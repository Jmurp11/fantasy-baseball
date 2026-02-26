import { PrismaClient } from '../generated/prisma';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // ============================================================
  // MLB Teams — all 30 with correct Retrosheet IDs
  // ============================================================
  const teams = [
    // AL East
    { retrosheetId: 'BAL', name: 'Baltimore Orioles', league: 'AL', division: 'East' },
    { retrosheetId: 'BOS', name: 'Boston Red Sox', league: 'AL', division: 'East' },
    { retrosheetId: 'NYA', name: 'New York Yankees', league: 'AL', division: 'East' },
    { retrosheetId: 'TBA', name: 'Tampa Bay Rays', league: 'AL', division: 'East' },
    { retrosheetId: 'TOR', name: 'Toronto Blue Jays', league: 'AL', division: 'East' },
    // AL Central
    { retrosheetId: 'CHA', name: 'Chicago White Sox', league: 'AL', division: 'Central' },
    { retrosheetId: 'CLE', name: 'Cleveland Guardians', league: 'AL', division: 'Central' },
    { retrosheetId: 'DET', name: 'Detroit Tigers', league: 'AL', division: 'Central' },
    { retrosheetId: 'KCA', name: 'Kansas City Royals', league: 'AL', division: 'Central' },
    { retrosheetId: 'MIN', name: 'Minnesota Twins', league: 'AL', division: 'Central' },
    // AL West
    { retrosheetId: 'HOU', name: 'Houston Astros', league: 'AL', division: 'West' },
    { retrosheetId: 'ANA', name: 'Los Angeles Angels', league: 'AL', division: 'West' },
    { retrosheetId: 'OAK', name: 'Oakland Athletics', league: 'AL', division: 'West' },
    { retrosheetId: 'SEA', name: 'Seattle Mariners', league: 'AL', division: 'West' },
    { retrosheetId: 'TEX', name: 'Texas Rangers', league: 'AL', division: 'West' },
    // NL East
    { retrosheetId: 'ATL', name: 'Atlanta Braves', league: 'NL', division: 'East' },
    { retrosheetId: 'MIA', name: 'Miami Marlins', league: 'NL', division: 'East' },
    { retrosheetId: 'NYN', name: 'New York Mets', league: 'NL', division: 'East' },
    { retrosheetId: 'PHI', name: 'Philadelphia Phillies', league: 'NL', division: 'East' },
    { retrosheetId: 'WAS', name: 'Washington Nationals', league: 'NL', division: 'East' },
    // NL Central
    { retrosheetId: 'CHN', name: 'Chicago Cubs', league: 'NL', division: 'Central' },
    { retrosheetId: 'CIN', name: 'Cincinnati Reds', league: 'NL', division: 'Central' },
    { retrosheetId: 'MIL', name: 'Milwaukee Brewers', league: 'NL', division: 'Central' },
    { retrosheetId: 'PIT', name: 'Pittsburgh Pirates', league: 'NL', division: 'Central' },
    { retrosheetId: 'SLN', name: 'St. Louis Cardinals', league: 'NL', division: 'Central' },
    // NL West
    { retrosheetId: 'ARI', name: 'Arizona Diamondbacks', league: 'NL', division: 'West' },
    { retrosheetId: 'COL', name: 'Colorado Rockies', league: 'NL', division: 'West' },
    { retrosheetId: 'LAN', name: 'Los Angeles Dodgers', league: 'NL', division: 'West' },
    { retrosheetId: 'SDN', name: 'San Diego Padres', league: 'NL', division: 'West' },
    { retrosheetId: 'SFN', name: 'San Francisco Giants', league: 'NL', division: 'West' },
  ];

  for (const team of teams) {
    await prisma.mlbTeam.upsert({
      where: { retrosheetId: team.retrosheetId },
      update: {},
      create: team,
    });
  }
  console.log(`Seeded ${teams.length} MLB teams`);

  // ============================================================
  // Sample Players — ~50 players (mix of hitters and pitchers)
  // ============================================================
  const players = [
    // Hitters
    { retrosheetId: 'oMDhtS001', mlbId: '660271', firstName: 'Shohei', lastName: 'Ohtani', bats: 'L', throws: 'R', birthDate: new Date('1994-07-05'), debutDate: new Date('2018-03-29') },
    { retrosheetId: 'judgA001', mlbId: '592450', firstName: 'Aaron', lastName: 'Judge', bats: 'R', throws: 'R', birthDate: new Date('1992-04-26'), debutDate: new Date('2016-08-13') },
    { retrosheetId: 'bettm001', mlbId: '605141', firstName: 'Mookie', lastName: 'Betts', bats: 'R', throws: 'R', birthDate: new Date('1992-10-07'), debutDate: new Date('2014-06-29') },
    { retrosheetId: 'sotoj001', mlbId: '665742', firstName: 'Juan', lastName: 'Soto', bats: 'L', throws: 'L', birthDate: new Date('1998-10-25'), debutDate: new Date('2018-05-20') },
    { retrosheetId: 'tatif001', mlbId: '664901', firstName: 'Fernando', lastName: 'Tatis Jr.', bats: 'R', throws: 'R', birthDate: new Date('1999-01-02'), debutDate: new Date('2019-03-28') },
    { retrosheetId: 'freef001', mlbId: '518692', firstName: 'Freddie', lastName: 'Freeman', bats: 'L', throws: 'R', birthDate: new Date('1989-09-12'), debutDate: new Date('2010-09-01') },
    { retrosheetId: 'acunr001', mlbId: '660670', firstName: 'Ronald', lastName: 'Acuna Jr.', bats: 'R', throws: 'R', birthDate: new Date('1997-12-18'), debutDate: new Date('2018-04-25') },
    { retrosheetId: 'turnt001', mlbId: '607208', firstName: 'Trea', lastName: 'Turner', bats: 'R', throws: 'R', birthDate: new Date('1993-06-30'), debutDate: new Date('2015-08-21') },
    { retrosheetId: 'rodnj001', mlbId: '677594', firstName: 'Julio', lastName: 'Rodriguez', bats: 'R', throws: 'R', birthDate: new Date('2000-12-29'), debutDate: new Date('2022-04-08') },
    { retrosheetId: 'arenN001', mlbId: '571448', firstName: 'Nolan', lastName: 'Arenado', bats: 'R', throws: 'R', birthDate: new Date('1991-04-16'), debutDate: new Date('2013-04-28') },
    { retrosheetId: 'trouM001', mlbId: '545361', firstName: 'Mike', lastName: 'Trout', bats: 'R', throws: 'R', birthDate: new Date('1991-08-07'), debutDate: new Date('2011-07-08') },
    { retrosheetId: 'lindF001', mlbId: '596019', firstName: 'Francisco', lastName: 'Lindor', bats: 'B', throws: 'R', birthDate: new Date('1993-11-14'), debutDate: new Date('2015-06-14') },
    { retrosheetId: 'ramij003', mlbId: '608070', firstName: 'Jose', lastName: 'Ramirez', bats: 'B', throws: 'R', birthDate: new Date('1992-09-17'), debutDate: new Date('2013-09-01') },
    { retrosheetId: 'goldP001', mlbId: '502671', firstName: 'Paul', lastName: 'Goldschmidt', bats: 'R', throws: 'R', birthDate: new Date('1987-09-10'), debutDate: new Date('2011-08-01') },
    { retrosheetId: 'harpB001', mlbId: '547180', firstName: 'Bryce', lastName: 'Harper', bats: 'L', throws: 'R', birthDate: new Date('1992-10-16'), debutDate: new Date('2012-04-28') },
    { retrosheetId: 'machM001', mlbId: '592518', firstName: 'Manny', lastName: 'Machado', bats: 'R', throws: 'R', birthDate: new Date('1992-07-06'), debutDate: new Date('2012-08-09') },
    { retrosheetId: 'guerV002', mlbId: '665489', firstName: 'Vladimir', lastName: 'Guerrero Jr.', bats: 'R', throws: 'R', birthDate: new Date('1999-03-16'), debutDate: new Date('2019-04-26') },
    { retrosheetId: 'altuj001', mlbId: '514888', firstName: 'Jose', lastName: 'Altuve', bats: 'R', throws: 'R', birthDate: new Date('1990-05-06'), debutDate: new Date('2011-07-20') },
    { retrosheetId: 'reald001', mlbId: '624641', firstName: 'Bryan', lastName: 'Reynolds', bats: 'B', throws: 'R', birthDate: new Date('1995-01-27'), debutDate: new Date('2019-04-20') },
    { retrosheetId: 'tuckt001', mlbId: '607333', firstName: 'Kyle', lastName: 'Tucker', bats: 'L', throws: 'R', birthDate: new Date('1997-01-17'), debutDate: new Date('2018-07-07') },
    { retrosheetId: 'seagC001', mlbId: '608369', firstName: 'Corey', lastName: 'Seager', bats: 'L', throws: 'R', birthDate: new Date('1994-04-27'), debutDate: new Date('2015-09-03') },
    { retrosheetId: 'rileA001', mlbId: '663586', firstName: 'Austin', lastName: 'Riley', bats: 'R', throws: 'R', birthDate: new Date('1997-04-02'), debutDate: new Date('2019-05-15') },
    { retrosheetId: 'dewac001', mlbId: '666185', firstName: 'Corbin', lastName: 'Carroll', bats: 'L', throws: 'L', birthDate: new Date('2000-08-21'), debutDate: new Date('2022-08-29') },
    { retrosheetId: 'henam001', mlbId: '669742', firstName: 'Gunnar', lastName: 'Henderson', bats: 'L', throws: 'R', birthDate: new Date('2001-06-29'), debutDate: new Date('2022-08-31') },
    { retrosheetId: 'wittb001', mlbId: '677951', firstName: 'Bobby', lastName: 'Witt Jr.', bats: 'R', throws: 'R', birthDate: new Date('2000-06-14'), debutDate: new Date('2022-04-07') },
    // Pitchers
    { retrosheetId: 'coleg001', mlbId: '543037', firstName: 'Gerrit', lastName: 'Cole', bats: 'R', throws: 'R', birthDate: new Date('1990-09-08'), debutDate: new Date('2013-06-11') },
    { retrosheetId: 'degrJ001', mlbId: '594798', firstName: 'Jacob', lastName: 'deGrom', bats: 'L', throws: 'R', birthDate: new Date('1988-06-19'), debutDate: new Date('2014-05-15') },
    { retrosheetId: 'alcaS001', mlbId: '645261', firstName: 'Sandy', lastName: 'Alcantara', bats: 'R', throws: 'R', birthDate: new Date('1995-09-07'), debutDate: new Date('2017-09-07') },
    { retrosheetId: 'verlJ001', mlbId: '434378', firstName: 'Justin', lastName: 'Verlander', bats: 'R', throws: 'R', birthDate: new Date('1983-02-20'), debutDate: new Date('2005-07-04') },
    { retrosheetId: 'biebs001', mlbId: '669456', firstName: 'Shane', lastName: 'Bieber', bats: 'R', throws: 'R', birthDate: new Date('1995-05-31'), debutDate: new Date('2018-05-31') },
    { retrosheetId: 'burneC001', mlbId: '669203', firstName: 'Corbin', lastName: 'Burnes', bats: 'R', throws: 'R', birthDate: new Date('1994-10-22'), debutDate: new Date('2018-07-10') },
    { retrosheetId: 'wheez001', mlbId: '554430', firstName: 'Zack', lastName: 'Wheeler', bats: 'L', throws: 'R', birthDate: new Date('1990-05-30'), debutDate: new Date('2013-06-18') },
    { retrosheetId: 'schem001', mlbId: '453286', firstName: 'Max', lastName: 'Scherzer', bats: 'R', throws: 'R', birthDate: new Date('1984-07-27'), debutDate: new Date('2008-04-29') },
    { retrosheetId: 'woodrB001', mlbId: '605540', firstName: 'Brandon', lastName: 'Woodruff', bats: 'L', throws: 'R', birthDate: new Date('1993-02-10'), debutDate: new Date('2017-05-20') },
    { retrosheetId: 'frieds001', mlbId: '608331', firstName: 'Max', lastName: 'Fried', bats: 'L', throws: 'L', birthDate: new Date('1994-01-18'), debutDate: new Date('2017-08-08') },
    { retrosheetId: 'gausmK001', mlbId: '592332', firstName: 'Kevin', lastName: 'Gausman', bats: 'L', throws: 'R', birthDate: new Date('1991-01-06'), debutDate: new Date('2013-05-23') },
    { retrosheetId: 'streS001', mlbId: '621381', firstName: 'Spencer', lastName: 'Strider', bats: 'R', throws: 'R', birthDate: new Date('1998-10-28'), debutDate: new Date('2021-10-01') },
    { retrosheetId: 'gilbL001', mlbId: '669302', firstName: 'Logan', lastName: 'Gilbert', bats: 'R', throws: 'R', birthDate: new Date('1997-05-05'), debutDate: new Date('2021-05-13') },
    { retrosheetId: 'nolaa001', mlbId: '592286', firstName: 'Aaron', lastName: 'Nola', bats: 'R', throws: 'R', birthDate: new Date('1993-06-04'), debutDate: new Date('2015-07-21') },
    { retrosheetId: 'webbL001', mlbId: '657277', firstName: 'Logan', lastName: 'Webb', bats: 'R', throws: 'R', birthDate: new Date('1996-11-18'), debutDate: new Date('2019-08-17') },
    // Relief pitchers
    { retrosheetId: 'diazE001', mlbId: '621242', firstName: 'Edwin', lastName: 'Diaz', bats: 'R', throws: 'R', birthDate: new Date('1994-03-22'), debutDate: new Date('2016-06-06') },
    { retrosheetId: 'hadeJ001', mlbId: '623352', firstName: 'Josh', lastName: 'Hader', bats: 'L', throws: 'L', birthDate: new Date('1994-04-07'), debutDate: new Date('2017-06-10') },
    { retrosheetId: 'classE001', mlbId: '681351', firstName: 'Emmanuel', lastName: 'Clase', bats: 'R', throws: 'R', birthDate: new Date('1998-03-18'), debutDate: new Date('2019-08-07') },
    { retrosheetId: 'pressR001', mlbId: '656271', firstName: 'Ryan', lastName: 'Pressly', bats: 'R', throws: 'R', birthDate: new Date('1988-12-15'), debutDate: new Date('2013-03-31') },
    { retrosheetId: 'heliR001', mlbId: '623474', firstName: 'Ryan', lastName: 'Helsley', bats: 'R', throws: 'R', birthDate: new Date('1994-07-18'), debutDate: new Date('2019-04-29') },
    // More hitters
    { retrosheetId: 'olsoM001', mlbId: '621566', firstName: 'Matt', lastName: 'Olson', bats: 'L', throws: 'R', birthDate: new Date('1994-03-29'), debutDate: new Date('2016-09-12') },
    { retrosheetId: 'schwK001', mlbId: '656941', firstName: 'Kyle', lastName: 'Schwarber', bats: 'L', throws: 'R', birthDate: new Date('1993-03-05'), debutDate: new Date('2015-06-16') },
    { retrosheetId: 'yorkeM001', mlbId: '676661', firstName: 'Marcus', lastName: 'Semien', bats: 'R', throws: 'R', birthDate: new Date('1990-09-17'), debutDate: new Date('2013-09-13') },
    { retrosheetId: 'albieO001', mlbId: '645277', firstName: 'Ozzie', lastName: 'Albies', bats: 'B', throws: 'R', birthDate: new Date('1997-01-07'), debutDate: new Date('2017-08-01') },
    { retrosheetId: 'croneJ001', mlbId: '681867', firstName: 'Jackson', lastName: 'Chourio', bats: 'R', throws: 'R', birthDate: new Date('2004-03-11'), debutDate: new Date('2024-03-28') },
    { retrosheetId: 'bregs001', mlbId: '608324', firstName: 'Alex', lastName: 'Bregman', bats: 'R', throws: 'R', birthDate: new Date('1994-03-30'), debutDate: new Date('2016-07-25') },
  ];

  for (const player of players) {
    await prisma.mlbPlayer.upsert({
      where: { retrosheetId: player.retrosheetId },
      update: {},
      create: player,
    });
  }
  console.log(`Seeded ${players.length} MLB players`);

  // ============================================================
  // Fantasy League — 1 league with 12 teams
  // ============================================================
  const league = await prisma.fantasyLeague.create({
    data: {
      yahooLeagueId: 'nhl.l.12345',
      name: 'The Show Fantasy League',
      season: 2025,
      playoffStartWeek: 22,
      playoffTeams: 6,
      teamsCount: 12,
      weeklyAcquisitionLimit: 7,
    },
  });
  console.log(`Created fantasy league: ${league.name}`);

  const fantasyTeamNames = [
    'Dingers and Donuts',
    'The Mendoza Liners',
    'Ace Ventura',
    'Homer Simpsons',
    'The Strikeout Kings',
    'Waiver Wire Warriors',
    'Caught Stealing Hearts',
    'Bullpen Bandits',
    'Grand Slam Jams',
    'The Closers',
    'Walk-Off Winners',
    'Fantasy Phenoms',
  ];

  const createdTeams = [];
  for (let i = 0; i < fantasyTeamNames.length; i++) {
    const team = await prisma.fantasyTeam.create({
      data: {
        leagueId: league.leagueId,
        yahooTeamId: `t.${i + 1}`,
        teamName: fantasyTeamNames[i],
      },
    });
    createdTeams.push(team);
  }
  console.log(`Created ${createdTeams.length} fantasy teams`);

  // Set waiver priority for each team
  for (let i = 0; i < createdTeams.length; i++) {
    await prisma.waiverPriority.create({
      data: {
        leagueId: league.leagueId,
        teamId: createdTeams[i].teamId,
        priorityRank: i + 1,
      },
    });
  }
  console.log('Set waiver priority for all teams');

  console.log('Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
