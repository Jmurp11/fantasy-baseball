import * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "./prismaNamespace.js";
export type LogOptions<ClientOptions extends Prisma.PrismaClientOptions> = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never;
export interface PrismaClientConstructor {
    new <Options extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions, LogOpts extends LogOptions<Options> = LogOptions<Options>, OmitOpts extends Prisma.PrismaClientOptions['omit'] = Options extends {
        omit: infer U;
    } ? U : Prisma.PrismaClientOptions['omit'], ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs>(options: Prisma.Subset<Options, Prisma.PrismaClientOptions>): PrismaClient<LogOpts, OmitOpts, ExtArgs>;
}
export interface PrismaClient<in LogOpts extends Prisma.LogLevel = never, in out OmitOpts extends Prisma.PrismaClientOptions['omit'] = undefined, in out ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['other'];
    };
    $on<V extends LogOpts>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;
    $connect(): runtime.Types.Utils.JsPromise<void>;
    $disconnect(): runtime.Types.Utils.JsPromise<void>;
    $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;
    $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;
    $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;
    $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;
    $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: {
        isolationLevel?: Prisma.TransactionIsolationLevel;
    }): runtime.Types.Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>;
    $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => runtime.Types.Utils.JsPromise<R>, options?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: Prisma.TransactionIsolationLevel;
    }): runtime.Types.Utils.JsPromise<R>;
    $extends: runtime.Types.Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<OmitOpts>, ExtArgs, runtime.Types.Utils.Call<Prisma.TypeMapCb<OmitOpts>, {
        extArgs: ExtArgs;
    }>>;
    get mlbTeam(): Prisma.MlbTeamDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get mlbPlayer(): Prisma.MlbPlayerDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get mlbGame(): Prisma.MlbGameDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get mlbBattingGameStat(): Prisma.MlbBattingGameStatDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get mlbPitchingGameStat(): Prisma.MlbPitchingGameStatDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get playerRestOfSeasonProjection(): Prisma.PlayerRestOfSeasonProjectionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get playerWeeklyProjection(): Prisma.PlayerWeeklyProjectionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get fantasyLeague(): Prisma.FantasyLeagueDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get fantasyTeam(): Prisma.FantasyTeamDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get fantasyRoster(): Prisma.FantasyRosterDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get fantasyMatchup(): Prisma.FantasyMatchupDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get fantasyTransaction(): Prisma.FantasyTransactionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get waiverPriority(): Prisma.WaiverPriorityDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get fantasyDraftResult(): Prisma.FantasyDraftResultDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get draftPickTraded(): Prisma.DraftPickTradedDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get keeperAssignment(): Prisma.KeeperAssignmentDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get matchupSimulation(): Prisma.MatchupSimulationDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get rawRetrosheetDailyLog(): Prisma.RawRetrosheetDailyLogDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get playerIdMap(): Prisma.PlayerIdMapDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get ingestLog(): Prisma.IngestLogDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
}
export declare function getPrismaClientClass(): PrismaClientConstructor;
