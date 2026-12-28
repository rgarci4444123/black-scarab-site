export function previousCompletedDate(now) {
  const date=new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
  const d=new Date(date+'T12:00:00Z');d.setUTCDate(d.getUTCDate()-1);
  while([0,6].includes(d.getUTCDay()))d.setUTCDate(d.getUTCDate()-1);
  return d.toISOString().slice(0,10);
}
export function pendingTradingDates(after,through,mics,closures) {
  const dates=[];const d=new Date(after+'T12:00:00Z');
  while(true){d.setUTCDate(d.getUTCDate()+1);const date=d.toISOString().slice(0,10);if(date>through)break;
    if([0,6].includes(d.getUTCDay()))continue;
    if([...new Set(mics)].every(mic=>verifiedClosureFor(mic,date,closures)))continue;
    dates.push(date);
  }
  return dates;
}

export function verifiedClosureFor(mic, date, closures) {
  return closures.find(entry => entry.mic === mic && entry.from <= date && date <= entry.through
    && entry.sourceUrl && entry.evidence && entry.verifiedAt);
}

// Some providers repeat the preceding close on a non-trading day. Keep the
// received observation for validation, but use the last actual trading date.
export function classifyClosedMarketRows(rows, closures) {
  for (const row of rows) {
    if (verifiedClosureFor(row.expectedMic, row.date, closures)) {
      row.closedMarketRepeat = true;
    }
  }
  return rows.filter(row => !row.closedMarketRepeat);
}

export function matchesClosedMarketRepeat(repeat, previous) {
  return repeat.close === previous.validatedClose && repeat.validatedClose === previous.validatedClose
    && repeat.dividend === 0 && repeat.splitFactor === 1 && !repeat.hasTradingActivity;
}
