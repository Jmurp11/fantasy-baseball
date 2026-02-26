"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.defineExtension = exports.JsonNullValueFilter = exports.NullsOrder = exports.QueryMode = exports.NullableJsonNullValueInput = exports.SortOrder = exports.IngestLogScalarFieldEnum = exports.PlayerIdMapScalarFieldEnum = exports.RawRetrosheetDailyLogScalarFieldEnum = exports.MatchupSimulationScalarFieldEnum = exports.KeeperAssignmentScalarFieldEnum = exports.DraftPickTradedScalarFieldEnum = exports.FantasyDraftResultScalarFieldEnum = exports.WaiverPriorityScalarFieldEnum = exports.FantasyTransactionScalarFieldEnum = exports.FantasyMatchupScalarFieldEnum = exports.FantasyRosterScalarFieldEnum = exports.FantasyTeamScalarFieldEnum = exports.FantasyLeagueScalarFieldEnum = exports.PlayerWeeklyProjectionScalarFieldEnum = exports.PlayerRestOfSeasonProjectionScalarFieldEnum = exports.MlbPitchingGameStatScalarFieldEnum = exports.MlbBattingGameStatScalarFieldEnum = exports.MlbGameScalarFieldEnum = exports.MlbPlayerScalarFieldEnum = exports.MlbTeamScalarFieldEnum = exports.TransactionIsolationLevel = exports.ModelName = exports.AnyNull = exports.JsonNull = exports.DbNull = exports.NullTypes = exports.prismaVersion = exports.getExtensionContext = exports.Decimal = exports.Sql = exports.raw = exports.join = exports.empty = exports.sql = exports.PrismaClientValidationError = exports.PrismaClientInitializationError = exports.PrismaClientRustPanicError = exports.PrismaClientUnknownRequestError = exports.PrismaClientKnownRequestError = void 0;
const runtime = __importStar(require("@prisma/client/runtime/client"));
exports.PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
exports.PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
exports.PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
exports.PrismaClientInitializationError = runtime.PrismaClientInitializationError;
exports.PrismaClientValidationError = runtime.PrismaClientValidationError;
exports.sql = runtime.sqltag;
exports.empty = runtime.empty;
exports.join = runtime.join;
exports.raw = runtime.raw;
exports.Sql = runtime.Sql;
exports.Decimal = runtime.Decimal;
exports.getExtensionContext = runtime.Extensions.getExtensionContext;
exports.prismaVersion = {
    client: "7.4.1",
    engine: "55ae170b1ced7fc6ed07a15f110549408c501bb3"
};
exports.NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
exports.DbNull = runtime.DbNull;
exports.JsonNull = runtime.JsonNull;
exports.AnyNull = runtime.AnyNull;
exports.ModelName = {
    MlbTeam: 'MlbTeam',
    MlbPlayer: 'MlbPlayer',
    MlbGame: 'MlbGame',
    MlbBattingGameStat: 'MlbBattingGameStat',
    MlbPitchingGameStat: 'MlbPitchingGameStat',
    PlayerRestOfSeasonProjection: 'PlayerRestOfSeasonProjection',
    PlayerWeeklyProjection: 'PlayerWeeklyProjection',
    FantasyLeague: 'FantasyLeague',
    FantasyTeam: 'FantasyTeam',
    FantasyRoster: 'FantasyRoster',
    FantasyMatchup: 'FantasyMatchup',
    FantasyTransaction: 'FantasyTransaction',
    WaiverPriority: 'WaiverPriority',
    FantasyDraftResult: 'FantasyDraftResult',
    DraftPickTraded: 'DraftPickTraded',
    KeeperAssignment: 'KeeperAssignment',
    MatchupSimulation: 'MatchupSimulation',
    RawRetrosheetDailyLog: 'RawRetrosheetDailyLog',
    PlayerIdMap: 'PlayerIdMap',
    IngestLog: 'IngestLog'
};
exports.TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
exports.MlbTeamScalarFieldEnum = {
    teamId: 'teamId',
    retrosheetId: 'retrosheetId',
    name: 'name',
    league: 'league',
    division: 'division'
};
exports.MlbPlayerScalarFieldEnum = {
    playerId: 'playerId',
    retrosheetId: 'retrosheetId',
    mlbId: 'mlbId',
    firstName: 'firstName',
    lastName: 'lastName',
    bats: 'bats',
    throws: 'throws',
    birthDate: 'birthDate',
    debutDate: 'debutDate'
};
exports.MlbGameScalarFieldEnum = {
    gameId: 'gameId',
    retrosheetGameId: 'retrosheetGameId',
    gameDate: 'gameDate',
    season: 'season',
    parkId: 'parkId',
    homeTeamId: 'homeTeamId',
    awayTeamId: 'awayTeamId',
    attendance: 'attendance',
    dayNight: 'dayNight',
    temperature: 'temperature',
    windSpeed: 'windSpeed',
    windDirection: 'windDirection',
    weather: 'weather'
};
exports.MlbBattingGameStatScalarFieldEnum = {
    id: 'id',
    gameId: 'gameId',
    playerId: 'playerId',
    teamId: 'teamId',
    lineupPosition: 'lineupPosition',
    plateAppearances: 'plateAppearances',
    atBats: 'atBats',
    runs: 'runs',
    hits: 'hits',
    singles: 'singles',
    doubles: 'doubles',
    triples: 'triples',
    homeRuns: 'homeRuns',
    totalBases: 'totalBases',
    rbi: 'rbi',
    walks: 'walks',
    hbp: 'hbp',
    strikeouts: 'strikeouts',
    stolenBases: 'stolenBases',
    caughtStealing: 'caughtStealing',
    gidp: 'gidp'
};
exports.MlbPitchingGameStatScalarFieldEnum = {
    id: 'id',
    gameId: 'gameId',
    playerId: 'playerId',
    teamId: 'teamId',
    inningsPitched: 'inningsPitched',
    hitsAllowed: 'hitsAllowed',
    earnedRuns: 'earnedRuns',
    walks: 'walks',
    strikeouts: 'strikeouts',
    homeRunsAllowed: 'homeRunsAllowed',
    battersFaced: 'battersFaced',
    pitches: 'pitches',
    strikes: 'strikes',
    holds: 'holds',
    saves: 'saves',
    winFlag: 'winFlag',
    qualityStartFlag: 'qualityStartFlag'
};
exports.PlayerRestOfSeasonProjectionScalarFieldEnum = {
    projectionId: 'projectionId',
    playerId: 'playerId',
    season: 'season',
    createdAt: 'createdAt',
    projRuns: 'projRuns',
    projHits: 'projHits',
    projHr: 'projHr',
    projRbi: 'projRbi',
    projAvg: 'projAvg',
    projSb: 'projSb',
    projOps: 'projOps',
    projWins: 'projWins',
    projStrikeouts: 'projStrikeouts',
    projEra: 'projEra',
    projWhip: 'projWhip',
    projSavesHolds: 'projSavesHolds',
    projQualityStarts: 'projQualityStarts'
};
exports.PlayerWeeklyProjectionScalarFieldEnum = {
    id: 'id',
    playerId: 'playerId',
    leagueId: 'leagueId',
    weekStart: 'weekStart',
    weekEnd: 'weekEnd',
    expGames: 'expGames',
    expStarts: 'expStarts',
    projRuns: 'projRuns',
    projHits: 'projHits',
    projHr: 'projHr',
    projRbi: 'projRbi',
    projAvg: 'projAvg',
    projSb: 'projSb',
    projOps: 'projOps',
    projWins: 'projWins',
    projStrikeouts: 'projStrikeouts',
    projEra: 'projEra',
    projWhip: 'projWhip',
    projSavesHolds: 'projSavesHolds',
    projQualityStarts: 'projQualityStarts'
};
exports.FantasyLeagueScalarFieldEnum = {
    leagueId: 'leagueId',
    yahooLeagueId: 'yahooLeagueId',
    name: 'name',
    season: 'season',
    playoffStartWeek: 'playoffStartWeek',
    playoffTeams: 'playoffTeams',
    teamsCount: 'teamsCount',
    weeklyAcquisitionLimit: 'weeklyAcquisitionLimit'
};
exports.FantasyTeamScalarFieldEnum = {
    teamId: 'teamId',
    leagueId: 'leagueId',
    yahooTeamId: 'yahooTeamId',
    teamName: 'teamName'
};
exports.FantasyRosterScalarFieldEnum = {
    id: 'id',
    leagueId: 'leagueId',
    teamId: 'teamId',
    playerId: 'playerId',
    position: 'position',
    isActive: 'isActive',
    rosterDate: 'rosterDate'
};
exports.FantasyMatchupScalarFieldEnum = {
    matchupId: 'matchupId',
    leagueId: 'leagueId',
    week: 'week',
    teamA: 'teamA',
    teamB: 'teamB',
    teamAWins: 'teamAWins',
    teamBWins: 'teamBWins'
};
exports.FantasyTransactionScalarFieldEnum = {
    transactionId: 'transactionId',
    leagueId: 'leagueId',
    teamId: 'teamId',
    playerId: 'playerId',
    transactionType: 'transactionType',
    transactionDate: 'transactionDate'
};
exports.WaiverPriorityScalarFieldEnum = {
    leagueId: 'leagueId',
    teamId: 'teamId',
    priorityRank: 'priorityRank'
};
exports.FantasyDraftResultScalarFieldEnum = {
    id: 'id',
    leagueId: 'leagueId',
    round: 'round',
    pick: 'pick',
    overallPick: 'overallPick',
    teamId: 'teamId',
    playerId: 'playerId'
};
exports.DraftPickTradedScalarFieldEnum = {
    id: 'id',
    leagueId: 'leagueId',
    originalTeamId: 'originalTeamId',
    currentOwnerTeamId: 'currentOwnerTeamId',
    season: 'season',
    round: 'round'
};
exports.KeeperAssignmentScalarFieldEnum = {
    id: 'id',
    leagueId: 'leagueId',
    teamId: 'teamId',
    playerId: 'playerId',
    keeperType: 'keeperType',
    season: 'season'
};
exports.MatchupSimulationScalarFieldEnum = {
    id: 'id',
    leagueId: 'leagueId',
    week: 'week',
    teamId: 'teamId',
    winProbability: 'winProbability',
    categoryWinProbs: 'categoryWinProbs',
    createdAt: 'createdAt'
};
exports.RawRetrosheetDailyLogScalarFieldEnum = {
    id: 'id',
    rawJson: 'rawJson',
    season: 'season'
};
exports.PlayerIdMapScalarFieldEnum = {
    id: 'id',
    retrosheetId: 'retrosheetId',
    mlbId: 'mlbId',
    yahooId: 'yahooId',
    playerId: 'playerId'
};
exports.IngestLogScalarFieldEnum = {
    id: 'id',
    source: 'source',
    startedAt: 'startedAt',
    finishedAt: 'finishedAt',
    status: 'status',
    rowsProcessed: 'rowsProcessed',
    error: 'error'
};
exports.SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
exports.NullableJsonNullValueInput = {
    DbNull: exports.DbNull,
    JsonNull: exports.JsonNull
};
exports.QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
exports.NullsOrder = {
    first: 'first',
    last: 'last'
};
exports.JsonNullValueFilter = {
    DbNull: exports.DbNull,
    JsonNull: exports.JsonNull,
    AnyNull: exports.AnyNull
};
exports.defineExtension = runtime.Extensions.defineExtension;
//# sourceMappingURL=prismaNamespace.js.map