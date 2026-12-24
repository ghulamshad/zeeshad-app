const SHEET_ID = '1YNCHyIUmS7UFlqHGGQysoBIGar_MVb2DPH5r22SbcFU';
const HEADERS = [
  'Timestamp',
  'Name',
  'Email',
  'Phone',
  'Company',
  'Website',
  'Business stage',
  'Need',
  '90-day win',
  'Investment',
  'Timeline',
  'Notes',
  'Status',
  'Meeting start',
  'Timezone',
  'Meet link',
  'Calendar event ID',
  'Source',
];

function json(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
}

function props() {
  return PropertiesService.getScriptProperties();
}

function calendarId() {
  return props().getProperty('CALENDAR_ID') || 'primary';
}

function setupConsultSheet() {
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
  sheet.setName('Sheet1');
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, HEADERS.length);
}

function doGet() {
  setupConsultSheet();
  return json({ ok: true, sheet: 'ZeeShad Queries' });
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents || '{}');
    const secret = props().getProperty('CONSULT_SECRET') || '';
    if (secret && data.secret !== secret) {
      return json({ ok: false, error: 'Unauthorized' });
    }

    if (data.action === 'busy') {
      return json({ ok: true, busy: listBusy(data.timeMin, data.timeMax) });
    }
    if (data.action === 'save') {
      return json({ ok: true, row: saveLead(data.lead, data.status || 'Awaiting booking') });
    }
    if (data.action === 'book') {
      return json(bookMeeting(data.lead, data.start, data.end, data.row));
    }
    return json({ ok: false, error: 'Unknown action' });
  } catch (err) {
    return json({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

function listBusy(timeMin, timeMax) {
  const calendar = CalendarApp.getCalendarById(calendarId()) || CalendarApp.getDefaultCalendar();
  const events = calendar.getEvents(new Date(timeMin), new Date(timeMax));
  return events.map(function (event) {
    return { start: event.getStartTime().toISOString(), end: event.getEndTime().toISOString() };
  });
}

function leadValues(lead, extra) {
  return [
    new Date().toISOString(),
    lead.name || '',
    lead.email || '',
    lead.phone || '',
    lead.company || '',
    lead.website || '',
    lead.stage || '',
    lead.need || '',
    lead.outcome || '',
    lead.investment || '',
    lead.timeline || '',
    lead.notes || '',
    extra.status || '',
    extra.meetingStart || '',
    extra.timezone || '',
    extra.meetLink || '',
    extra.eventId || '',
    'Website consultation popup',
  ];
}

function saveLead(lead, status) {
  setupConsultSheet();
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
  sheet.appendRow(leadValues(lead, { status: status }));
  return sheet.getLastRow();
}

function bookMeeting(lead, start, end, row) {
  setupConsultSheet();
  const resource = {
    summary: 'ZeeShad consultation — ' + lead.name,
    description: [
      'Name: ' + lead.name,
      'Email: ' + lead.email,
      'Phone: ' + (lead.phone || '—'),
      'Company: ' + (lead.company || '—'),
      'Website: ' + (lead.website || '—'),
      'Stage: ' + lead.stage,
      'Need: ' + lead.need,
      '90-day win: ' + lead.outcome,
      'Investment: ' + lead.investment,
      'Timeline: ' + lead.timeline,
      lead.notes ? 'Notes: ' + lead.notes : '',
    ]
      .filter(String)
      .join('\n'),
    start: { dateTime: start, timeZone: 'America/New_York' },
    end: { dateTime: end, timeZone: 'America/New_York' },
    attendees: [{ email: lead.email, displayName: lead.name }],
    conferenceData: {
      createRequest: {
        requestId: Utilities.getUuid(),
        conferenceSolutionKey: { type: 'hangoutsMeet' },
      },
    },
  };

  const event = Calendar.Events.insert(resource, calendarId(), {
    conferenceDataVersion: 1,
    sendUpdates: 'all',
  });

  const meetLink =
    event.hangoutLink ||
    ((event.conferenceData && event.conferenceData.entryPoints) || [])
      .filter(function (entry) {
        return entry.entryPointType === 'video';
      })
      .map(function (entry) {
        return entry.uri;
      })[0] ||
    '';

  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
  const values = leadValues(lead, {
    status: 'Booked',
    meetingStart: start,
    timezone: 'America/New_York',
    meetLink: meetLink,
    eventId: event.id || '',
  });

  if (row) {
    sheet.getRange(row, 1, 1, values.length).setValues([values]);
  } else {
    sheet.appendRow(values);
    row = sheet.getLastRow();
  }

  return { ok: true, meetLink: meetLink, eventId: event.id || '', row: row };
}
