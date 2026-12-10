/**
 * Fun With Klallam round results -> this Google Sheet. Version 3 (Dec 10, 2026).
 *
 * Paste this whole file into Extensions > Apps Script of the results sheet, replacing what
 * is there, then deploy it as a NEW VERSION of the existing deployment (see README.md next
 * to this file) so the web address stays the same.
 *
 * Each game has its own tab: FishyBird, Build the Phrase, Phrase Rain, and the Animals
 * picture games Picture Match, Memory Flip, Picture Rain and Animal Parade. A tab appears
 * the first time its game sends a round. The tab version 1 used, "Rounds", is renamed
 * "FishyBird" the first time this runs; no rows are lost.
 */

var MAX_ROUNDS_PER_REQUEST = 200;
var OLD_FISHYBIRD_TAB = 'Rounds';

var TABS = {
  fishybird: {
    name: 'FishyBird',
    headers: ['Round id', 'Date', 'Player', 'Level', 'Caught', 'Out of', 'Percent', 'Words missed'],
    row: function (r) {
      var caught = num_(r.caught), outOf = num_(r.outOf);
      if (caught === null || outOf === null) return null;
      return [safe_(text_(r.level, 40)), caught, outOf, outOf > 0 ? caught / outOf : 0, list_(r.missed)];
    },
    percentColumn: 7
  },
  buildphrase: {
    name: 'Build the Phrase',
    headers: ['Round id', 'Date', 'Player', 'Chapter', 'First try', 'Out of', 'Percent', 'Phrases to practice'],
    row: function (r) {
      var first = num_(r.firstTry), outOf = num_(r.outOf);
      if (first === null || outOf === null) return null;
      return [safe_(text_(r.chapter, 40)), first, outOf, outOf > 0 ? first / outOf : 0, list_(r.practice)];
    },
    percentColumn: 7
  },
  phraserain: {
    name: 'Phrase Rain',
    headers: ['Round id', 'Date', 'Player', 'Chapter', 'Score', 'Wrong taps', 'Phrases to practice'],
    row: function (r) {
      var score = num_(r.score), wrong = num_(r.wrongTaps);
      if (score === null || wrong === null) return null;
      return [safe_(text_(r.chapter, 40)), score, wrong, list_(r.practice)];
    },
    percentColumn: 0
  },
  picturematch: {
    name: 'Picture Match',
    headers: ['Round id', 'Date', 'Player', 'Chapter', 'First try', 'Out of', 'Percent', 'Animals to practice'],
    row: function (r) {
      var first = num_(r.firstTry), outOf = num_(r.outOf);
      if (first === null || outOf === null) return null;
      return [safe_(text_(r.chapter, 40)), first, outOf, outOf > 0 ? first / outOf : 0, list_(r.practice)];
    },
    percentColumn: 7
  },
  memoryflip: {
    name: 'Memory Flip',
    headers: ['Round id', 'Date', 'Player', 'Chapter', 'Pairs', 'Moves', 'Seconds'],
    row: function (r) {
      var pairs = num_(r.pairs), moves = num_(r.moves), seconds = num_(r.seconds);
      if (pairs === null || moves === null || seconds === null) return null;
      return [safe_(text_(r.chapter, 40)), pairs, moves, seconds];
    },
    percentColumn: 0
  },
  picturerain: {
    name: 'Picture Rain',
    headers: ['Round id', 'Date', 'Player', 'Chapter', 'Score', 'Wrong taps', 'Animals to practice'],
    row: function (r) {
      var score = num_(r.score), wrong = num_(r.wrongTaps);
      if (score === null || wrong === null) return null;
      return [safe_(text_(r.chapter, 40)), score, wrong, list_(r.practice)];
    },
    percentColumn: 0
  },
  animalparade: {
    name: 'Animal Parade',
    headers: ['Round id', 'Date', 'Player', 'Chapter', 'Score', 'Wrong taps', 'Animals to practice'],
    row: function (r) {
      var score = num_(r.score), wrong = num_(r.wrongTaps);
      if (score === null || wrong === null) return null;
      return [safe_(text_(r.chapter, 40)), score, wrong, list_(r.practice)];
    },
    percentColumn: 0
  }
};

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var data = JSON.parse(e.postData.contents);
    // Version 1 of the game sent no game name; those rounds are FishyBird's.
    var game = TABS[data.game] ? data.game : 'fishybird';
    var tab = TABS[game];
    var rounds = Array.isArray(data.rounds) ? data.rounds.slice(0, MAX_ROUNDS_PER_REQUEST) : [];
    var sheet = getSheet_(tab);
    var seen = existingIds_(sheet);
    var rows = [];
    for (var i = 0; i < rounds.length; i++) {
      var row = toRow_(rounds[i], tab);
      if (row === null || seen[row[0]]) continue;
      seen[row[0]] = true;
      rows.push(row);
    }
    if (rows.length > 0) {
      var first = sheet.getLastRow() + 1;
      sheet.getRange(first, 1, rows.length, tab.headers.length).setValues(rows);
      sheet.getRange(first, 2, rows.length, 1).setNumberFormat('yyyy-mm-dd h:mm am/pm');
      if (tab.percentColumn > 0) sheet.getRange(first, tab.percentColumn, rows.length, 1).setNumberFormat('0%');
    }
    return reply_({ ok: true, game: game, added: rows.length, version: 3 });
  } catch (error) {
    return reply_({ ok: false, error: String(error) });
  } finally {
    lock.releaseLock();
  }
}

/** Visiting the web app address in a browser shows this, which proves it is deployed. */
function doGet() {
  return reply_({ ok: true, message: 'Fun With Klallam sheet is ready.', version: 3 });
}

function getSheet_(tab) {
  var book = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = book.getSheetByName(tab.name);
  if (sheet === null && tab === TABS.fishybird) {
    var old = book.getSheetByName(OLD_FISHYBIRD_TAB);
    if (old !== null) {
      old.setName(tab.name);
      sheet = old;
    }
  }
  if (sheet === null) sheet = book.insertSheet(tab.name);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(tab.headers);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, tab.headers.length).setFontWeight('bold');
  }
  return sheet;
}

function existingIds_(sheet) {
  var seen = {};
  var count = sheet.getLastRow() - 1;
  if (count < 1) return seen;
  var ids = sheet.getRange(2, 1, count, 1).getValues();
  for (var i = 0; i < ids.length; i++) seen[String(ids[i][0])] = true;
  return seen;
}

function toRow_(round, tab) {
  if (round === null || typeof round !== 'object') return null;
  var id = text_(round.id, 40);
  var at = new Date(round.at);
  if (id === '' || isNaN(at.getTime())) return null;
  var rest = tab.row(round);
  if (rest === null) return null;
  return [id, at, safe_(text_(round.playerName, 30))].concat(rest);
}

function num_(value) {
  var n = Number(value);
  return isFinite(n) ? n : null;
}

function list_(value) {
  var items = Array.isArray(value) ? value.slice(0, 50) : [];
  var words = [];
  for (var i = 0; i < items.length; i++) words.push(text_(items[i], 80));
  return safe_(words.join(', '));
}

function text_(value, max) {
  return String(value === undefined || value === null ? '' : value).trim().slice(0, max);
}

/** Text starting with = + - or @ would be read as a formula; an apostrophe keeps it text. */
function safe_(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function reply_(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON
  );
}
