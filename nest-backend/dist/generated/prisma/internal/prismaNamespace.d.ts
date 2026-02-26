import * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../models.js";
import { type PrismaClient } from "./class.js";
export type * from '../models.js';
export type DMMF = typeof runtime.DMMF;
export type PrismaPromise<T> = runtime.Types.Public.PrismaPromise<T>;
export declare const PrismaClientKnownRequestError: typeof runtime.PrismaClientKnownRequestError;
export type PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
export declare const PrismaClientUnknownRequestError: typeof runtime.PrismaClientUnknownRequestError;
export type PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
export declare const PrismaClientRustPanicError: typeof runtime.PrismaClientRustPanicError;
export type PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
export declare const PrismaClientInitializationError: typeof runtime.PrismaClientInitializationError;
export type PrismaClientInitializationError = runtime.PrismaClientInitializationError;
export declare const PrismaClientValidationError: typeof runtime.PrismaClientValidationError;
export type PrismaClientValidationError = runtime.PrismaClientValidationError;
export declare const sql: typeof runtime.sqltag;
export declare const empty: runtime.Sql;
export declare const join: typeof runtime.join;
export declare const raw: typeof runtime.raw;
export declare const Sql: typeof runtime.Sql;
export type Sql = runtime.Sql;
export declare const Decimal: typeof runtime.Decimal;
export type Decimal = runtime.Decimal;
export type DecimalJsLike = runtime.DecimalJsLike;
export type Extension = runtime.Types.Extensions.UserArgs;
export declare const getExtensionContext: typeof runtime.Extensions.getExtensionContext;
export type Args<T, F extends runtime.Operation> = runtime.Types.Public.Args<T, F>;
export type Payload<T, F extends runtime.Operation = never> = runtime.Types.Public.Payload<T, F>;
export type Result<T, A, F extends runtime.Operation> = runtime.Types.Public.Result<T, A, F>;
export type Exact<A, W> = runtime.Types.Public.Exact<A, W>;
export type PrismaVersion = {
    client: string;
    engine: string;
};
export declare const prismaVersion: PrismaVersion;
export type Bytes = runtime.Bytes;
export type JsonObject = runtime.JsonObject;
export type JsonArray = runtime.JsonArray;
export type JsonValue = runtime.JsonValue;
export type InputJsonObject = runtime.InputJsonObject;
export type InputJsonArray = runtime.InputJsonArray;
export type InputJsonValue = runtime.InputJsonValue;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: runtime.DbNullClass;
export declare const JsonNull: runtime.JsonNullClass;
export declare const AnyNull: runtime.AnyNullClass;
type SelectAndInclude = {
    select: any;
    include: any;
};
type SelectAndOmit = {
    select: any;
    omit: any;
};
type Prisma__Pick<T, K extends keyof T> = {
    [P in K]: T[P];
};
export type Enumerable<T> = T | Array<T>;
export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
};
export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & (T extends SelectAndInclude ? 'Please either choose `select` or `include`.' : T extends SelectAndOmit ? 'Please either choose `select` or `omit`.' : {});
export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & K;
type Without<T, U> = {
    [P in Exclude<keyof T, keyof U>]?: never;
};
export type XOR<T, U> = T extends object ? U extends object ? (Without<T, U> & U) | (Without<U, T> & T) : U : T;
type IsObject<T extends any> = T extends Array<any> ? False : T extends Date ? False : T extends Uint8Array ? False : T extends BigInt ? False : T extends object ? True : False;
export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T;
type __Either<O extends object, K extends Key> = Omit<O, K> & {
    [P in K]: Prisma__Pick<O, P & keyof O>;
}[K];
type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>;
type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>;
type _Either<O extends object, K extends Key, strict extends Boolean> = {
    1: EitherStrict<O, K>;
    0: EitherLoose<O, K>;
}[strict];
export type Either<O extends object, K extends Key, strict extends Boolean = 1> = O extends unknown ? _Either<O, K, strict> : never;
export type Union = any;
export type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K];
} & {};
export type IntersectOf<U extends Union> = (U extends unknown ? (k: U) => void : never) extends (k: infer I) => void ? I : never;
export type Overwrite<O extends object, O1 extends object> = {
    [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
} & {};
type _Merge<U extends object> = IntersectOf<Overwrite<U, {
    [K in keyof U]-?: At<U, K>;
}>>;
type Key = string | number | symbol;
type AtStrict<O extends object, K extends Key> = O[K & keyof O];
type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
    1: AtStrict<O, K>;
    0: AtLoose<O, K>;
}[strict];
export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
} & {};
export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
} & {};
type _Record<K extends keyof any, T> = {
    [P in K]: T;
};
type NoExpand<T> = T extends unknown ? T : never;
export type AtLeast<O extends object, K extends string> = NoExpand<O extends unknown ? (K extends keyof O ? {
    [P in K]: O[P];
} & O : O) | {
    [P in keyof O as P extends K ? P : never]-?: O[P];
} & O : never>;
type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;
export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;
export type Boolean = True | False;
export type True = 1;
export type False = 0;
export type Not<B extends Boolean> = {
    0: 1;
    1: 0;
}[B];
export type Extends<A1 extends any, A2 extends any> = [A1] extends [never] ? 0 : A1 extends A2 ? 1 : 0;
export type Has<U extends Union, U1 extends Union> = Not<Extends<Exclude<U1, U>, U1>>;
export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
        0: 0;
        1: 1;
    };
    1: {
        0: 1;
        1: 1;
    };
}[B1][B2];
export type Keys<U extends Union> = U extends unknown ? keyof U : never;
export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O ? O[P] : never;
} : never;
type FieldPaths<T, U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>> = IsObject<T> extends True ? U : T;
export type GetHavingFields<T> = {
    [K in keyof T]: Or<Or<Extends<'OR', K>, Extends<'AND', K>>, Extends<'NOT', K>> extends True ? T[K] extends infer TK ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never> : never : {} extends FieldPaths<T[K]> ? never : K;
}[keyof T];
type _TupleToUnion<T> = T extends (infer E)[] ? E : never;
type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>;
export type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T;
export type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>;
export type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T;
export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>;
type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>;
export declare const ModelName: {
    readonly MlbTeam: "MlbTeam";
    readonly MlbPlayer: "MlbPlayer";
    readonly MlbGame: "MlbGame";
    readonly MlbBattingGameStat: "MlbBattingGameStat";
    readonly MlbPitchingGameStat: "MlbPitchingGameStat";
    readonly PlayerRestOfSeasonProjection: "PlayerRestOfSeasonProjection";
    readonly PlayerWeeklyProjection: "PlayerWeeklyProjection";
    readonly FantasyLeague: "FantasyLeague";
    readonly FantasyTeam: "FantasyTeam";
    readonly FantasyRoster: "FantasyRoster";
    readonly FantasyMatchup: "FantasyMatchup";
    readonly FantasyTransaction: "FantasyTransaction";
    readonly WaiverPriority: "WaiverPriority";
    readonly FantasyDraftResult: "FantasyDraftResult";
    readonly DraftPickTraded: "DraftPickTraded";
    readonly KeeperAssignment: "KeeperAssignment";
    readonly MatchupSimulation: "MatchupSimulation";
    readonly RawRetrosheetDailyLog: "RawRetrosheetDailyLog";
    readonly PlayerIdMap: "PlayerIdMap";
    readonly IngestLog: "IngestLog";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export interface TypeMapCb<GlobalOmitOptions = {}> extends runtime.Types.Utils.Fn<{
    extArgs: runtime.Types.Extensions.InternalArgs;
}, runtime.Types.Utils.Record<string, any>> {
    returns: TypeMap<this['params']['extArgs'], GlobalOmitOptions>;
}
export type TypeMap<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
        omit: GlobalOmitOptions;
    };
    meta: {
        modelProps: "mlbTeam" | "mlbPlayer" | "mlbGame" | "mlbBattingGameStat" | "mlbPitchingGameStat" | "playerRestOfSeasonProjection" | "playerWeeklyProjection" | "fantasyLeague" | "fantasyTeam" | "fantasyRoster" | "fantasyMatchup" | "fantasyTransaction" | "waiverPriority" | "fantasyDraftResult" | "draftPickTraded" | "keeperAssignment" | "matchupSimulation" | "rawRetrosheetDailyLog" | "playerIdMap" | "ingestLog";
        txIsolationLevel: TransactionIsolationLevel;
    };
    model: {
        MlbTeam: {
            payload: Prisma.$MlbTeamPayload<ExtArgs>;
            fields: Prisma.MlbTeamFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.MlbTeamFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbTeamPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.MlbTeamFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbTeamPayload>;
                };
                findFirst: {
                    args: Prisma.MlbTeamFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbTeamPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.MlbTeamFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbTeamPayload>;
                };
                findMany: {
                    args: Prisma.MlbTeamFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbTeamPayload>[];
                };
                create: {
                    args: Prisma.MlbTeamCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbTeamPayload>;
                };
                createMany: {
                    args: Prisma.MlbTeamCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.MlbTeamCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbTeamPayload>[];
                };
                delete: {
                    args: Prisma.MlbTeamDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbTeamPayload>;
                };
                update: {
                    args: Prisma.MlbTeamUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbTeamPayload>;
                };
                deleteMany: {
                    args: Prisma.MlbTeamDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.MlbTeamUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.MlbTeamUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbTeamPayload>[];
                };
                upsert: {
                    args: Prisma.MlbTeamUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbTeamPayload>;
                };
                aggregate: {
                    args: Prisma.MlbTeamAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMlbTeam>;
                };
                groupBy: {
                    args: Prisma.MlbTeamGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MlbTeamGroupByOutputType>[];
                };
                count: {
                    args: Prisma.MlbTeamCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MlbTeamCountAggregateOutputType> | number;
                };
            };
        };
        MlbPlayer: {
            payload: Prisma.$MlbPlayerPayload<ExtArgs>;
            fields: Prisma.MlbPlayerFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.MlbPlayerFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbPlayerPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.MlbPlayerFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbPlayerPayload>;
                };
                findFirst: {
                    args: Prisma.MlbPlayerFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbPlayerPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.MlbPlayerFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbPlayerPayload>;
                };
                findMany: {
                    args: Prisma.MlbPlayerFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbPlayerPayload>[];
                };
                create: {
                    args: Prisma.MlbPlayerCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbPlayerPayload>;
                };
                createMany: {
                    args: Prisma.MlbPlayerCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.MlbPlayerCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbPlayerPayload>[];
                };
                delete: {
                    args: Prisma.MlbPlayerDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbPlayerPayload>;
                };
                update: {
                    args: Prisma.MlbPlayerUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbPlayerPayload>;
                };
                deleteMany: {
                    args: Prisma.MlbPlayerDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.MlbPlayerUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.MlbPlayerUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbPlayerPayload>[];
                };
                upsert: {
                    args: Prisma.MlbPlayerUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbPlayerPayload>;
                };
                aggregate: {
                    args: Prisma.MlbPlayerAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMlbPlayer>;
                };
                groupBy: {
                    args: Prisma.MlbPlayerGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MlbPlayerGroupByOutputType>[];
                };
                count: {
                    args: Prisma.MlbPlayerCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MlbPlayerCountAggregateOutputType> | number;
                };
            };
        };
        MlbGame: {
            payload: Prisma.$MlbGamePayload<ExtArgs>;
            fields: Prisma.MlbGameFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.MlbGameFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbGamePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.MlbGameFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbGamePayload>;
                };
                findFirst: {
                    args: Prisma.MlbGameFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbGamePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.MlbGameFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbGamePayload>;
                };
                findMany: {
                    args: Prisma.MlbGameFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbGamePayload>[];
                };
                create: {
                    args: Prisma.MlbGameCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbGamePayload>;
                };
                createMany: {
                    args: Prisma.MlbGameCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.MlbGameCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbGamePayload>[];
                };
                delete: {
                    args: Prisma.MlbGameDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbGamePayload>;
                };
                update: {
                    args: Prisma.MlbGameUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbGamePayload>;
                };
                deleteMany: {
                    args: Prisma.MlbGameDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.MlbGameUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.MlbGameUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbGamePayload>[];
                };
                upsert: {
                    args: Prisma.MlbGameUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbGamePayload>;
                };
                aggregate: {
                    args: Prisma.MlbGameAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMlbGame>;
                };
                groupBy: {
                    args: Prisma.MlbGameGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MlbGameGroupByOutputType>[];
                };
                count: {
                    args: Prisma.MlbGameCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MlbGameCountAggregateOutputType> | number;
                };
            };
        };
        MlbBattingGameStat: {
            payload: Prisma.$MlbBattingGameStatPayload<ExtArgs>;
            fields: Prisma.MlbBattingGameStatFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.MlbBattingGameStatFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbBattingGameStatPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.MlbBattingGameStatFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbBattingGameStatPayload>;
                };
                findFirst: {
                    args: Prisma.MlbBattingGameStatFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbBattingGameStatPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.MlbBattingGameStatFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbBattingGameStatPayload>;
                };
                findMany: {
                    args: Prisma.MlbBattingGameStatFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbBattingGameStatPayload>[];
                };
                create: {
                    args: Prisma.MlbBattingGameStatCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbBattingGameStatPayload>;
                };
                createMany: {
                    args: Prisma.MlbBattingGameStatCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.MlbBattingGameStatCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbBattingGameStatPayload>[];
                };
                delete: {
                    args: Prisma.MlbBattingGameStatDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbBattingGameStatPayload>;
                };
                update: {
                    args: Prisma.MlbBattingGameStatUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbBattingGameStatPayload>;
                };
                deleteMany: {
                    args: Prisma.MlbBattingGameStatDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.MlbBattingGameStatUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.MlbBattingGameStatUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbBattingGameStatPayload>[];
                };
                upsert: {
                    args: Prisma.MlbBattingGameStatUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbBattingGameStatPayload>;
                };
                aggregate: {
                    args: Prisma.MlbBattingGameStatAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMlbBattingGameStat>;
                };
                groupBy: {
                    args: Prisma.MlbBattingGameStatGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MlbBattingGameStatGroupByOutputType>[];
                };
                count: {
                    args: Prisma.MlbBattingGameStatCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MlbBattingGameStatCountAggregateOutputType> | number;
                };
            };
        };
        MlbPitchingGameStat: {
            payload: Prisma.$MlbPitchingGameStatPayload<ExtArgs>;
            fields: Prisma.MlbPitchingGameStatFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.MlbPitchingGameStatFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbPitchingGameStatPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.MlbPitchingGameStatFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbPitchingGameStatPayload>;
                };
                findFirst: {
                    args: Prisma.MlbPitchingGameStatFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbPitchingGameStatPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.MlbPitchingGameStatFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbPitchingGameStatPayload>;
                };
                findMany: {
                    args: Prisma.MlbPitchingGameStatFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbPitchingGameStatPayload>[];
                };
                create: {
                    args: Prisma.MlbPitchingGameStatCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbPitchingGameStatPayload>;
                };
                createMany: {
                    args: Prisma.MlbPitchingGameStatCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.MlbPitchingGameStatCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbPitchingGameStatPayload>[];
                };
                delete: {
                    args: Prisma.MlbPitchingGameStatDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbPitchingGameStatPayload>;
                };
                update: {
                    args: Prisma.MlbPitchingGameStatUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbPitchingGameStatPayload>;
                };
                deleteMany: {
                    args: Prisma.MlbPitchingGameStatDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.MlbPitchingGameStatUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.MlbPitchingGameStatUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbPitchingGameStatPayload>[];
                };
                upsert: {
                    args: Prisma.MlbPitchingGameStatUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MlbPitchingGameStatPayload>;
                };
                aggregate: {
                    args: Prisma.MlbPitchingGameStatAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMlbPitchingGameStat>;
                };
                groupBy: {
                    args: Prisma.MlbPitchingGameStatGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MlbPitchingGameStatGroupByOutputType>[];
                };
                count: {
                    args: Prisma.MlbPitchingGameStatCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MlbPitchingGameStatCountAggregateOutputType> | number;
                };
            };
        };
        PlayerRestOfSeasonProjection: {
            payload: Prisma.$PlayerRestOfSeasonProjectionPayload<ExtArgs>;
            fields: Prisma.PlayerRestOfSeasonProjectionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PlayerRestOfSeasonProjectionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerRestOfSeasonProjectionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PlayerRestOfSeasonProjectionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerRestOfSeasonProjectionPayload>;
                };
                findFirst: {
                    args: Prisma.PlayerRestOfSeasonProjectionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerRestOfSeasonProjectionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PlayerRestOfSeasonProjectionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerRestOfSeasonProjectionPayload>;
                };
                findMany: {
                    args: Prisma.PlayerRestOfSeasonProjectionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerRestOfSeasonProjectionPayload>[];
                };
                create: {
                    args: Prisma.PlayerRestOfSeasonProjectionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerRestOfSeasonProjectionPayload>;
                };
                createMany: {
                    args: Prisma.PlayerRestOfSeasonProjectionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PlayerRestOfSeasonProjectionCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerRestOfSeasonProjectionPayload>[];
                };
                delete: {
                    args: Prisma.PlayerRestOfSeasonProjectionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerRestOfSeasonProjectionPayload>;
                };
                update: {
                    args: Prisma.PlayerRestOfSeasonProjectionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerRestOfSeasonProjectionPayload>;
                };
                deleteMany: {
                    args: Prisma.PlayerRestOfSeasonProjectionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PlayerRestOfSeasonProjectionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PlayerRestOfSeasonProjectionUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerRestOfSeasonProjectionPayload>[];
                };
                upsert: {
                    args: Prisma.PlayerRestOfSeasonProjectionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerRestOfSeasonProjectionPayload>;
                };
                aggregate: {
                    args: Prisma.PlayerRestOfSeasonProjectionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePlayerRestOfSeasonProjection>;
                };
                groupBy: {
                    args: Prisma.PlayerRestOfSeasonProjectionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PlayerRestOfSeasonProjectionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PlayerRestOfSeasonProjectionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PlayerRestOfSeasonProjectionCountAggregateOutputType> | number;
                };
            };
        };
        PlayerWeeklyProjection: {
            payload: Prisma.$PlayerWeeklyProjectionPayload<ExtArgs>;
            fields: Prisma.PlayerWeeklyProjectionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PlayerWeeklyProjectionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerWeeklyProjectionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PlayerWeeklyProjectionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerWeeklyProjectionPayload>;
                };
                findFirst: {
                    args: Prisma.PlayerWeeklyProjectionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerWeeklyProjectionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PlayerWeeklyProjectionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerWeeklyProjectionPayload>;
                };
                findMany: {
                    args: Prisma.PlayerWeeklyProjectionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerWeeklyProjectionPayload>[];
                };
                create: {
                    args: Prisma.PlayerWeeklyProjectionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerWeeklyProjectionPayload>;
                };
                createMany: {
                    args: Prisma.PlayerWeeklyProjectionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PlayerWeeklyProjectionCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerWeeklyProjectionPayload>[];
                };
                delete: {
                    args: Prisma.PlayerWeeklyProjectionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerWeeklyProjectionPayload>;
                };
                update: {
                    args: Prisma.PlayerWeeklyProjectionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerWeeklyProjectionPayload>;
                };
                deleteMany: {
                    args: Prisma.PlayerWeeklyProjectionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PlayerWeeklyProjectionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PlayerWeeklyProjectionUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerWeeklyProjectionPayload>[];
                };
                upsert: {
                    args: Prisma.PlayerWeeklyProjectionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerWeeklyProjectionPayload>;
                };
                aggregate: {
                    args: Prisma.PlayerWeeklyProjectionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePlayerWeeklyProjection>;
                };
                groupBy: {
                    args: Prisma.PlayerWeeklyProjectionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PlayerWeeklyProjectionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PlayerWeeklyProjectionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PlayerWeeklyProjectionCountAggregateOutputType> | number;
                };
            };
        };
        FantasyLeague: {
            payload: Prisma.$FantasyLeaguePayload<ExtArgs>;
            fields: Prisma.FantasyLeagueFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.FantasyLeagueFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyLeaguePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.FantasyLeagueFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyLeaguePayload>;
                };
                findFirst: {
                    args: Prisma.FantasyLeagueFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyLeaguePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.FantasyLeagueFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyLeaguePayload>;
                };
                findMany: {
                    args: Prisma.FantasyLeagueFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyLeaguePayload>[];
                };
                create: {
                    args: Prisma.FantasyLeagueCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyLeaguePayload>;
                };
                createMany: {
                    args: Prisma.FantasyLeagueCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.FantasyLeagueCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyLeaguePayload>[];
                };
                delete: {
                    args: Prisma.FantasyLeagueDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyLeaguePayload>;
                };
                update: {
                    args: Prisma.FantasyLeagueUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyLeaguePayload>;
                };
                deleteMany: {
                    args: Prisma.FantasyLeagueDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.FantasyLeagueUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.FantasyLeagueUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyLeaguePayload>[];
                };
                upsert: {
                    args: Prisma.FantasyLeagueUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyLeaguePayload>;
                };
                aggregate: {
                    args: Prisma.FantasyLeagueAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateFantasyLeague>;
                };
                groupBy: {
                    args: Prisma.FantasyLeagueGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.FantasyLeagueGroupByOutputType>[];
                };
                count: {
                    args: Prisma.FantasyLeagueCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.FantasyLeagueCountAggregateOutputType> | number;
                };
            };
        };
        FantasyTeam: {
            payload: Prisma.$FantasyTeamPayload<ExtArgs>;
            fields: Prisma.FantasyTeamFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.FantasyTeamFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyTeamPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.FantasyTeamFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyTeamPayload>;
                };
                findFirst: {
                    args: Prisma.FantasyTeamFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyTeamPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.FantasyTeamFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyTeamPayload>;
                };
                findMany: {
                    args: Prisma.FantasyTeamFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyTeamPayload>[];
                };
                create: {
                    args: Prisma.FantasyTeamCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyTeamPayload>;
                };
                createMany: {
                    args: Prisma.FantasyTeamCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.FantasyTeamCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyTeamPayload>[];
                };
                delete: {
                    args: Prisma.FantasyTeamDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyTeamPayload>;
                };
                update: {
                    args: Prisma.FantasyTeamUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyTeamPayload>;
                };
                deleteMany: {
                    args: Prisma.FantasyTeamDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.FantasyTeamUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.FantasyTeamUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyTeamPayload>[];
                };
                upsert: {
                    args: Prisma.FantasyTeamUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyTeamPayload>;
                };
                aggregate: {
                    args: Prisma.FantasyTeamAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateFantasyTeam>;
                };
                groupBy: {
                    args: Prisma.FantasyTeamGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.FantasyTeamGroupByOutputType>[];
                };
                count: {
                    args: Prisma.FantasyTeamCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.FantasyTeamCountAggregateOutputType> | number;
                };
            };
        };
        FantasyRoster: {
            payload: Prisma.$FantasyRosterPayload<ExtArgs>;
            fields: Prisma.FantasyRosterFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.FantasyRosterFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyRosterPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.FantasyRosterFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyRosterPayload>;
                };
                findFirst: {
                    args: Prisma.FantasyRosterFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyRosterPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.FantasyRosterFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyRosterPayload>;
                };
                findMany: {
                    args: Prisma.FantasyRosterFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyRosterPayload>[];
                };
                create: {
                    args: Prisma.FantasyRosterCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyRosterPayload>;
                };
                createMany: {
                    args: Prisma.FantasyRosterCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.FantasyRosterCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyRosterPayload>[];
                };
                delete: {
                    args: Prisma.FantasyRosterDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyRosterPayload>;
                };
                update: {
                    args: Prisma.FantasyRosterUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyRosterPayload>;
                };
                deleteMany: {
                    args: Prisma.FantasyRosterDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.FantasyRosterUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.FantasyRosterUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyRosterPayload>[];
                };
                upsert: {
                    args: Prisma.FantasyRosterUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyRosterPayload>;
                };
                aggregate: {
                    args: Prisma.FantasyRosterAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateFantasyRoster>;
                };
                groupBy: {
                    args: Prisma.FantasyRosterGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.FantasyRosterGroupByOutputType>[];
                };
                count: {
                    args: Prisma.FantasyRosterCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.FantasyRosterCountAggregateOutputType> | number;
                };
            };
        };
        FantasyMatchup: {
            payload: Prisma.$FantasyMatchupPayload<ExtArgs>;
            fields: Prisma.FantasyMatchupFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.FantasyMatchupFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyMatchupPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.FantasyMatchupFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyMatchupPayload>;
                };
                findFirst: {
                    args: Prisma.FantasyMatchupFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyMatchupPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.FantasyMatchupFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyMatchupPayload>;
                };
                findMany: {
                    args: Prisma.FantasyMatchupFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyMatchupPayload>[];
                };
                create: {
                    args: Prisma.FantasyMatchupCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyMatchupPayload>;
                };
                createMany: {
                    args: Prisma.FantasyMatchupCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.FantasyMatchupCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyMatchupPayload>[];
                };
                delete: {
                    args: Prisma.FantasyMatchupDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyMatchupPayload>;
                };
                update: {
                    args: Prisma.FantasyMatchupUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyMatchupPayload>;
                };
                deleteMany: {
                    args: Prisma.FantasyMatchupDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.FantasyMatchupUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.FantasyMatchupUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyMatchupPayload>[];
                };
                upsert: {
                    args: Prisma.FantasyMatchupUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyMatchupPayload>;
                };
                aggregate: {
                    args: Prisma.FantasyMatchupAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateFantasyMatchup>;
                };
                groupBy: {
                    args: Prisma.FantasyMatchupGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.FantasyMatchupGroupByOutputType>[];
                };
                count: {
                    args: Prisma.FantasyMatchupCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.FantasyMatchupCountAggregateOutputType> | number;
                };
            };
        };
        FantasyTransaction: {
            payload: Prisma.$FantasyTransactionPayload<ExtArgs>;
            fields: Prisma.FantasyTransactionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.FantasyTransactionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyTransactionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.FantasyTransactionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyTransactionPayload>;
                };
                findFirst: {
                    args: Prisma.FantasyTransactionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyTransactionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.FantasyTransactionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyTransactionPayload>;
                };
                findMany: {
                    args: Prisma.FantasyTransactionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyTransactionPayload>[];
                };
                create: {
                    args: Prisma.FantasyTransactionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyTransactionPayload>;
                };
                createMany: {
                    args: Prisma.FantasyTransactionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.FantasyTransactionCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyTransactionPayload>[];
                };
                delete: {
                    args: Prisma.FantasyTransactionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyTransactionPayload>;
                };
                update: {
                    args: Prisma.FantasyTransactionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyTransactionPayload>;
                };
                deleteMany: {
                    args: Prisma.FantasyTransactionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.FantasyTransactionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.FantasyTransactionUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyTransactionPayload>[];
                };
                upsert: {
                    args: Prisma.FantasyTransactionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyTransactionPayload>;
                };
                aggregate: {
                    args: Prisma.FantasyTransactionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateFantasyTransaction>;
                };
                groupBy: {
                    args: Prisma.FantasyTransactionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.FantasyTransactionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.FantasyTransactionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.FantasyTransactionCountAggregateOutputType> | number;
                };
            };
        };
        WaiverPriority: {
            payload: Prisma.$WaiverPriorityPayload<ExtArgs>;
            fields: Prisma.WaiverPriorityFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.WaiverPriorityFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WaiverPriorityPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.WaiverPriorityFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WaiverPriorityPayload>;
                };
                findFirst: {
                    args: Prisma.WaiverPriorityFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WaiverPriorityPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.WaiverPriorityFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WaiverPriorityPayload>;
                };
                findMany: {
                    args: Prisma.WaiverPriorityFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WaiverPriorityPayload>[];
                };
                create: {
                    args: Prisma.WaiverPriorityCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WaiverPriorityPayload>;
                };
                createMany: {
                    args: Prisma.WaiverPriorityCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.WaiverPriorityCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WaiverPriorityPayload>[];
                };
                delete: {
                    args: Prisma.WaiverPriorityDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WaiverPriorityPayload>;
                };
                update: {
                    args: Prisma.WaiverPriorityUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WaiverPriorityPayload>;
                };
                deleteMany: {
                    args: Prisma.WaiverPriorityDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.WaiverPriorityUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.WaiverPriorityUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WaiverPriorityPayload>[];
                };
                upsert: {
                    args: Prisma.WaiverPriorityUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WaiverPriorityPayload>;
                };
                aggregate: {
                    args: Prisma.WaiverPriorityAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateWaiverPriority>;
                };
                groupBy: {
                    args: Prisma.WaiverPriorityGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.WaiverPriorityGroupByOutputType>[];
                };
                count: {
                    args: Prisma.WaiverPriorityCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.WaiverPriorityCountAggregateOutputType> | number;
                };
            };
        };
        FantasyDraftResult: {
            payload: Prisma.$FantasyDraftResultPayload<ExtArgs>;
            fields: Prisma.FantasyDraftResultFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.FantasyDraftResultFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyDraftResultPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.FantasyDraftResultFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyDraftResultPayload>;
                };
                findFirst: {
                    args: Prisma.FantasyDraftResultFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyDraftResultPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.FantasyDraftResultFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyDraftResultPayload>;
                };
                findMany: {
                    args: Prisma.FantasyDraftResultFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyDraftResultPayload>[];
                };
                create: {
                    args: Prisma.FantasyDraftResultCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyDraftResultPayload>;
                };
                createMany: {
                    args: Prisma.FantasyDraftResultCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.FantasyDraftResultCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyDraftResultPayload>[];
                };
                delete: {
                    args: Prisma.FantasyDraftResultDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyDraftResultPayload>;
                };
                update: {
                    args: Prisma.FantasyDraftResultUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyDraftResultPayload>;
                };
                deleteMany: {
                    args: Prisma.FantasyDraftResultDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.FantasyDraftResultUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.FantasyDraftResultUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyDraftResultPayload>[];
                };
                upsert: {
                    args: Prisma.FantasyDraftResultUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FantasyDraftResultPayload>;
                };
                aggregate: {
                    args: Prisma.FantasyDraftResultAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateFantasyDraftResult>;
                };
                groupBy: {
                    args: Prisma.FantasyDraftResultGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.FantasyDraftResultGroupByOutputType>[];
                };
                count: {
                    args: Prisma.FantasyDraftResultCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.FantasyDraftResultCountAggregateOutputType> | number;
                };
            };
        };
        DraftPickTraded: {
            payload: Prisma.$DraftPickTradedPayload<ExtArgs>;
            fields: Prisma.DraftPickTradedFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.DraftPickTradedFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DraftPickTradedPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.DraftPickTradedFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DraftPickTradedPayload>;
                };
                findFirst: {
                    args: Prisma.DraftPickTradedFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DraftPickTradedPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.DraftPickTradedFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DraftPickTradedPayload>;
                };
                findMany: {
                    args: Prisma.DraftPickTradedFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DraftPickTradedPayload>[];
                };
                create: {
                    args: Prisma.DraftPickTradedCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DraftPickTradedPayload>;
                };
                createMany: {
                    args: Prisma.DraftPickTradedCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.DraftPickTradedCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DraftPickTradedPayload>[];
                };
                delete: {
                    args: Prisma.DraftPickTradedDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DraftPickTradedPayload>;
                };
                update: {
                    args: Prisma.DraftPickTradedUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DraftPickTradedPayload>;
                };
                deleteMany: {
                    args: Prisma.DraftPickTradedDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.DraftPickTradedUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.DraftPickTradedUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DraftPickTradedPayload>[];
                };
                upsert: {
                    args: Prisma.DraftPickTradedUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DraftPickTradedPayload>;
                };
                aggregate: {
                    args: Prisma.DraftPickTradedAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateDraftPickTraded>;
                };
                groupBy: {
                    args: Prisma.DraftPickTradedGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.DraftPickTradedGroupByOutputType>[];
                };
                count: {
                    args: Prisma.DraftPickTradedCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.DraftPickTradedCountAggregateOutputType> | number;
                };
            };
        };
        KeeperAssignment: {
            payload: Prisma.$KeeperAssignmentPayload<ExtArgs>;
            fields: Prisma.KeeperAssignmentFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.KeeperAssignmentFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$KeeperAssignmentPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.KeeperAssignmentFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$KeeperAssignmentPayload>;
                };
                findFirst: {
                    args: Prisma.KeeperAssignmentFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$KeeperAssignmentPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.KeeperAssignmentFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$KeeperAssignmentPayload>;
                };
                findMany: {
                    args: Prisma.KeeperAssignmentFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$KeeperAssignmentPayload>[];
                };
                create: {
                    args: Prisma.KeeperAssignmentCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$KeeperAssignmentPayload>;
                };
                createMany: {
                    args: Prisma.KeeperAssignmentCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.KeeperAssignmentCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$KeeperAssignmentPayload>[];
                };
                delete: {
                    args: Prisma.KeeperAssignmentDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$KeeperAssignmentPayload>;
                };
                update: {
                    args: Prisma.KeeperAssignmentUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$KeeperAssignmentPayload>;
                };
                deleteMany: {
                    args: Prisma.KeeperAssignmentDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.KeeperAssignmentUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.KeeperAssignmentUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$KeeperAssignmentPayload>[];
                };
                upsert: {
                    args: Prisma.KeeperAssignmentUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$KeeperAssignmentPayload>;
                };
                aggregate: {
                    args: Prisma.KeeperAssignmentAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateKeeperAssignment>;
                };
                groupBy: {
                    args: Prisma.KeeperAssignmentGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.KeeperAssignmentGroupByOutputType>[];
                };
                count: {
                    args: Prisma.KeeperAssignmentCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.KeeperAssignmentCountAggregateOutputType> | number;
                };
            };
        };
        MatchupSimulation: {
            payload: Prisma.$MatchupSimulationPayload<ExtArgs>;
            fields: Prisma.MatchupSimulationFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.MatchupSimulationFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MatchupSimulationPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.MatchupSimulationFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MatchupSimulationPayload>;
                };
                findFirst: {
                    args: Prisma.MatchupSimulationFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MatchupSimulationPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.MatchupSimulationFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MatchupSimulationPayload>;
                };
                findMany: {
                    args: Prisma.MatchupSimulationFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MatchupSimulationPayload>[];
                };
                create: {
                    args: Prisma.MatchupSimulationCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MatchupSimulationPayload>;
                };
                createMany: {
                    args: Prisma.MatchupSimulationCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.MatchupSimulationCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MatchupSimulationPayload>[];
                };
                delete: {
                    args: Prisma.MatchupSimulationDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MatchupSimulationPayload>;
                };
                update: {
                    args: Prisma.MatchupSimulationUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MatchupSimulationPayload>;
                };
                deleteMany: {
                    args: Prisma.MatchupSimulationDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.MatchupSimulationUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.MatchupSimulationUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MatchupSimulationPayload>[];
                };
                upsert: {
                    args: Prisma.MatchupSimulationUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$MatchupSimulationPayload>;
                };
                aggregate: {
                    args: Prisma.MatchupSimulationAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMatchupSimulation>;
                };
                groupBy: {
                    args: Prisma.MatchupSimulationGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MatchupSimulationGroupByOutputType>[];
                };
                count: {
                    args: Prisma.MatchupSimulationCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MatchupSimulationCountAggregateOutputType> | number;
                };
            };
        };
        RawRetrosheetDailyLog: {
            payload: Prisma.$RawRetrosheetDailyLogPayload<ExtArgs>;
            fields: Prisma.RawRetrosheetDailyLogFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.RawRetrosheetDailyLogFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RawRetrosheetDailyLogPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.RawRetrosheetDailyLogFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RawRetrosheetDailyLogPayload>;
                };
                findFirst: {
                    args: Prisma.RawRetrosheetDailyLogFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RawRetrosheetDailyLogPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.RawRetrosheetDailyLogFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RawRetrosheetDailyLogPayload>;
                };
                findMany: {
                    args: Prisma.RawRetrosheetDailyLogFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RawRetrosheetDailyLogPayload>[];
                };
                create: {
                    args: Prisma.RawRetrosheetDailyLogCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RawRetrosheetDailyLogPayload>;
                };
                createMany: {
                    args: Prisma.RawRetrosheetDailyLogCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.RawRetrosheetDailyLogCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RawRetrosheetDailyLogPayload>[];
                };
                delete: {
                    args: Prisma.RawRetrosheetDailyLogDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RawRetrosheetDailyLogPayload>;
                };
                update: {
                    args: Prisma.RawRetrosheetDailyLogUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RawRetrosheetDailyLogPayload>;
                };
                deleteMany: {
                    args: Prisma.RawRetrosheetDailyLogDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.RawRetrosheetDailyLogUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.RawRetrosheetDailyLogUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RawRetrosheetDailyLogPayload>[];
                };
                upsert: {
                    args: Prisma.RawRetrosheetDailyLogUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RawRetrosheetDailyLogPayload>;
                };
                aggregate: {
                    args: Prisma.RawRetrosheetDailyLogAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateRawRetrosheetDailyLog>;
                };
                groupBy: {
                    args: Prisma.RawRetrosheetDailyLogGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RawRetrosheetDailyLogGroupByOutputType>[];
                };
                count: {
                    args: Prisma.RawRetrosheetDailyLogCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RawRetrosheetDailyLogCountAggregateOutputType> | number;
                };
            };
        };
        PlayerIdMap: {
            payload: Prisma.$PlayerIdMapPayload<ExtArgs>;
            fields: Prisma.PlayerIdMapFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PlayerIdMapFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerIdMapPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PlayerIdMapFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerIdMapPayload>;
                };
                findFirst: {
                    args: Prisma.PlayerIdMapFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerIdMapPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PlayerIdMapFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerIdMapPayload>;
                };
                findMany: {
                    args: Prisma.PlayerIdMapFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerIdMapPayload>[];
                };
                create: {
                    args: Prisma.PlayerIdMapCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerIdMapPayload>;
                };
                createMany: {
                    args: Prisma.PlayerIdMapCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PlayerIdMapCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerIdMapPayload>[];
                };
                delete: {
                    args: Prisma.PlayerIdMapDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerIdMapPayload>;
                };
                update: {
                    args: Prisma.PlayerIdMapUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerIdMapPayload>;
                };
                deleteMany: {
                    args: Prisma.PlayerIdMapDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PlayerIdMapUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PlayerIdMapUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerIdMapPayload>[];
                };
                upsert: {
                    args: Prisma.PlayerIdMapUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PlayerIdMapPayload>;
                };
                aggregate: {
                    args: Prisma.PlayerIdMapAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePlayerIdMap>;
                };
                groupBy: {
                    args: Prisma.PlayerIdMapGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PlayerIdMapGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PlayerIdMapCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PlayerIdMapCountAggregateOutputType> | number;
                };
            };
        };
        IngestLog: {
            payload: Prisma.$IngestLogPayload<ExtArgs>;
            fields: Prisma.IngestLogFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.IngestLogFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IngestLogPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.IngestLogFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IngestLogPayload>;
                };
                findFirst: {
                    args: Prisma.IngestLogFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IngestLogPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.IngestLogFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IngestLogPayload>;
                };
                findMany: {
                    args: Prisma.IngestLogFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IngestLogPayload>[];
                };
                create: {
                    args: Prisma.IngestLogCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IngestLogPayload>;
                };
                createMany: {
                    args: Prisma.IngestLogCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.IngestLogCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IngestLogPayload>[];
                };
                delete: {
                    args: Prisma.IngestLogDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IngestLogPayload>;
                };
                update: {
                    args: Prisma.IngestLogUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IngestLogPayload>;
                };
                deleteMany: {
                    args: Prisma.IngestLogDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.IngestLogUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.IngestLogUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IngestLogPayload>[];
                };
                upsert: {
                    args: Prisma.IngestLogUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IngestLogPayload>;
                };
                aggregate: {
                    args: Prisma.IngestLogAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateIngestLog>;
                };
                groupBy: {
                    args: Prisma.IngestLogGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.IngestLogGroupByOutputType>[];
                };
                count: {
                    args: Prisma.IngestLogCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.IngestLogCountAggregateOutputType> | number;
                };
            };
        };
    };
} & {
    other: {
        payload: any;
        operations: {
            $executeRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $executeRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
            $queryRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $queryRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
        };
    };
};
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const MlbTeamScalarFieldEnum: {
    readonly teamId: "teamId";
    readonly retrosheetId: "retrosheetId";
    readonly name: "name";
    readonly league: "league";
    readonly division: "division";
};
export type MlbTeamScalarFieldEnum = (typeof MlbTeamScalarFieldEnum)[keyof typeof MlbTeamScalarFieldEnum];
export declare const MlbPlayerScalarFieldEnum: {
    readonly playerId: "playerId";
    readonly retrosheetId: "retrosheetId";
    readonly mlbId: "mlbId";
    readonly firstName: "firstName";
    readonly lastName: "lastName";
    readonly bats: "bats";
    readonly throws: "throws";
    readonly birthDate: "birthDate";
    readonly debutDate: "debutDate";
};
export type MlbPlayerScalarFieldEnum = (typeof MlbPlayerScalarFieldEnum)[keyof typeof MlbPlayerScalarFieldEnum];
export declare const MlbGameScalarFieldEnum: {
    readonly gameId: "gameId";
    readonly retrosheetGameId: "retrosheetGameId";
    readonly gameDate: "gameDate";
    readonly season: "season";
    readonly parkId: "parkId";
    readonly homeTeamId: "homeTeamId";
    readonly awayTeamId: "awayTeamId";
    readonly attendance: "attendance";
    readonly dayNight: "dayNight";
    readonly temperature: "temperature";
    readonly windSpeed: "windSpeed";
    readonly windDirection: "windDirection";
    readonly weather: "weather";
};
export type MlbGameScalarFieldEnum = (typeof MlbGameScalarFieldEnum)[keyof typeof MlbGameScalarFieldEnum];
export declare const MlbBattingGameStatScalarFieldEnum: {
    readonly id: "id";
    readonly gameId: "gameId";
    readonly playerId: "playerId";
    readonly teamId: "teamId";
    readonly lineupPosition: "lineupPosition";
    readonly plateAppearances: "plateAppearances";
    readonly atBats: "atBats";
    readonly runs: "runs";
    readonly hits: "hits";
    readonly singles: "singles";
    readonly doubles: "doubles";
    readonly triples: "triples";
    readonly homeRuns: "homeRuns";
    readonly totalBases: "totalBases";
    readonly rbi: "rbi";
    readonly walks: "walks";
    readonly hbp: "hbp";
    readonly strikeouts: "strikeouts";
    readonly stolenBases: "stolenBases";
    readonly caughtStealing: "caughtStealing";
    readonly gidp: "gidp";
};
export type MlbBattingGameStatScalarFieldEnum = (typeof MlbBattingGameStatScalarFieldEnum)[keyof typeof MlbBattingGameStatScalarFieldEnum];
export declare const MlbPitchingGameStatScalarFieldEnum: {
    readonly id: "id";
    readonly gameId: "gameId";
    readonly playerId: "playerId";
    readonly teamId: "teamId";
    readonly inningsPitched: "inningsPitched";
    readonly hitsAllowed: "hitsAllowed";
    readonly earnedRuns: "earnedRuns";
    readonly walks: "walks";
    readonly strikeouts: "strikeouts";
    readonly homeRunsAllowed: "homeRunsAllowed";
    readonly battersFaced: "battersFaced";
    readonly pitches: "pitches";
    readonly strikes: "strikes";
    readonly holds: "holds";
    readonly saves: "saves";
    readonly winFlag: "winFlag";
    readonly qualityStartFlag: "qualityStartFlag";
};
export type MlbPitchingGameStatScalarFieldEnum = (typeof MlbPitchingGameStatScalarFieldEnum)[keyof typeof MlbPitchingGameStatScalarFieldEnum];
export declare const PlayerRestOfSeasonProjectionScalarFieldEnum: {
    readonly projectionId: "projectionId";
    readonly playerId: "playerId";
    readonly season: "season";
    readonly createdAt: "createdAt";
    readonly projRuns: "projRuns";
    readonly projHits: "projHits";
    readonly projHr: "projHr";
    readonly projRbi: "projRbi";
    readonly projAvg: "projAvg";
    readonly projSb: "projSb";
    readonly projOps: "projOps";
    readonly projWins: "projWins";
    readonly projStrikeouts: "projStrikeouts";
    readonly projEra: "projEra";
    readonly projWhip: "projWhip";
    readonly projSavesHolds: "projSavesHolds";
    readonly projQualityStarts: "projQualityStarts";
};
export type PlayerRestOfSeasonProjectionScalarFieldEnum = (typeof PlayerRestOfSeasonProjectionScalarFieldEnum)[keyof typeof PlayerRestOfSeasonProjectionScalarFieldEnum];
export declare const PlayerWeeklyProjectionScalarFieldEnum: {
    readonly id: "id";
    readonly playerId: "playerId";
    readonly leagueId: "leagueId";
    readonly weekStart: "weekStart";
    readonly weekEnd: "weekEnd";
    readonly expGames: "expGames";
    readonly expStarts: "expStarts";
    readonly projRuns: "projRuns";
    readonly projHits: "projHits";
    readonly projHr: "projHr";
    readonly projRbi: "projRbi";
    readonly projAvg: "projAvg";
    readonly projSb: "projSb";
    readonly projOps: "projOps";
    readonly projWins: "projWins";
    readonly projStrikeouts: "projStrikeouts";
    readonly projEra: "projEra";
    readonly projWhip: "projWhip";
    readonly projSavesHolds: "projSavesHolds";
    readonly projQualityStarts: "projQualityStarts";
};
export type PlayerWeeklyProjectionScalarFieldEnum = (typeof PlayerWeeklyProjectionScalarFieldEnum)[keyof typeof PlayerWeeklyProjectionScalarFieldEnum];
export declare const FantasyLeagueScalarFieldEnum: {
    readonly leagueId: "leagueId";
    readonly yahooLeagueId: "yahooLeagueId";
    readonly name: "name";
    readonly season: "season";
    readonly playoffStartWeek: "playoffStartWeek";
    readonly playoffTeams: "playoffTeams";
    readonly teamsCount: "teamsCount";
    readonly weeklyAcquisitionLimit: "weeklyAcquisitionLimit";
};
export type FantasyLeagueScalarFieldEnum = (typeof FantasyLeagueScalarFieldEnum)[keyof typeof FantasyLeagueScalarFieldEnum];
export declare const FantasyTeamScalarFieldEnum: {
    readonly teamId: "teamId";
    readonly leagueId: "leagueId";
    readonly yahooTeamId: "yahooTeamId";
    readonly teamName: "teamName";
};
export type FantasyTeamScalarFieldEnum = (typeof FantasyTeamScalarFieldEnum)[keyof typeof FantasyTeamScalarFieldEnum];
export declare const FantasyRosterScalarFieldEnum: {
    readonly id: "id";
    readonly leagueId: "leagueId";
    readonly teamId: "teamId";
    readonly playerId: "playerId";
    readonly position: "position";
    readonly isActive: "isActive";
    readonly rosterDate: "rosterDate";
};
export type FantasyRosterScalarFieldEnum = (typeof FantasyRosterScalarFieldEnum)[keyof typeof FantasyRosterScalarFieldEnum];
export declare const FantasyMatchupScalarFieldEnum: {
    readonly matchupId: "matchupId";
    readonly leagueId: "leagueId";
    readonly week: "week";
    readonly teamA: "teamA";
    readonly teamB: "teamB";
    readonly teamAWins: "teamAWins";
    readonly teamBWins: "teamBWins";
};
export type FantasyMatchupScalarFieldEnum = (typeof FantasyMatchupScalarFieldEnum)[keyof typeof FantasyMatchupScalarFieldEnum];
export declare const FantasyTransactionScalarFieldEnum: {
    readonly transactionId: "transactionId";
    readonly leagueId: "leagueId";
    readonly teamId: "teamId";
    readonly playerId: "playerId";
    readonly transactionType: "transactionType";
    readonly transactionDate: "transactionDate";
};
export type FantasyTransactionScalarFieldEnum = (typeof FantasyTransactionScalarFieldEnum)[keyof typeof FantasyTransactionScalarFieldEnum];
export declare const WaiverPriorityScalarFieldEnum: {
    readonly leagueId: "leagueId";
    readonly teamId: "teamId";
    readonly priorityRank: "priorityRank";
};
export type WaiverPriorityScalarFieldEnum = (typeof WaiverPriorityScalarFieldEnum)[keyof typeof WaiverPriorityScalarFieldEnum];
export declare const FantasyDraftResultScalarFieldEnum: {
    readonly id: "id";
    readonly leagueId: "leagueId";
    readonly round: "round";
    readonly pick: "pick";
    readonly overallPick: "overallPick";
    readonly teamId: "teamId";
    readonly playerId: "playerId";
};
export type FantasyDraftResultScalarFieldEnum = (typeof FantasyDraftResultScalarFieldEnum)[keyof typeof FantasyDraftResultScalarFieldEnum];
export declare const DraftPickTradedScalarFieldEnum: {
    readonly id: "id";
    readonly leagueId: "leagueId";
    readonly originalTeamId: "originalTeamId";
    readonly currentOwnerTeamId: "currentOwnerTeamId";
    readonly season: "season";
    readonly round: "round";
};
export type DraftPickTradedScalarFieldEnum = (typeof DraftPickTradedScalarFieldEnum)[keyof typeof DraftPickTradedScalarFieldEnum];
export declare const KeeperAssignmentScalarFieldEnum: {
    readonly id: "id";
    readonly leagueId: "leagueId";
    readonly teamId: "teamId";
    readonly playerId: "playerId";
    readonly keeperType: "keeperType";
    readonly season: "season";
};
export type KeeperAssignmentScalarFieldEnum = (typeof KeeperAssignmentScalarFieldEnum)[keyof typeof KeeperAssignmentScalarFieldEnum];
export declare const MatchupSimulationScalarFieldEnum: {
    readonly id: "id";
    readonly leagueId: "leagueId";
    readonly week: "week";
    readonly teamId: "teamId";
    readonly winProbability: "winProbability";
    readonly categoryWinProbs: "categoryWinProbs";
    readonly createdAt: "createdAt";
};
export type MatchupSimulationScalarFieldEnum = (typeof MatchupSimulationScalarFieldEnum)[keyof typeof MatchupSimulationScalarFieldEnum];
export declare const RawRetrosheetDailyLogScalarFieldEnum: {
    readonly id: "id";
    readonly rawJson: "rawJson";
    readonly season: "season";
};
export type RawRetrosheetDailyLogScalarFieldEnum = (typeof RawRetrosheetDailyLogScalarFieldEnum)[keyof typeof RawRetrosheetDailyLogScalarFieldEnum];
export declare const PlayerIdMapScalarFieldEnum: {
    readonly id: "id";
    readonly retrosheetId: "retrosheetId";
    readonly mlbId: "mlbId";
    readonly yahooId: "yahooId";
    readonly playerId: "playerId";
};
export type PlayerIdMapScalarFieldEnum = (typeof PlayerIdMapScalarFieldEnum)[keyof typeof PlayerIdMapScalarFieldEnum];
export declare const IngestLogScalarFieldEnum: {
    readonly id: "id";
    readonly source: "source";
    readonly startedAt: "startedAt";
    readonly finishedAt: "finishedAt";
    readonly status: "status";
    readonly rowsProcessed: "rowsProcessed";
    readonly error: "error";
};
export type IngestLogScalarFieldEnum = (typeof IngestLogScalarFieldEnum)[keyof typeof IngestLogScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const NullableJsonNullValueInput: {
    readonly DbNull: runtime.DbNullClass;
    readonly JsonNull: runtime.JsonNullClass;
};
export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
export declare const JsonNullValueFilter: {
    readonly DbNull: runtime.DbNullClass;
    readonly JsonNull: runtime.JsonNullClass;
    readonly AnyNull: runtime.AnyNullClass;
};
export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter];
export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>;
export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>;
export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>;
export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>;
export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>;
export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>;
export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>;
export type ListBigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt[]'>;
export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>;
export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>;
export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>;
export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>;
export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>;
export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>;
export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>;
export type BatchPayload = {
    count: number;
};
export declare const defineExtension: runtime.Types.Extensions.ExtendsHook<"define", TypeMapCb, runtime.Types.Extensions.DefaultArgs>;
export type DefaultPrismaClient = PrismaClient;
export type ErrorFormat = 'pretty' | 'colorless' | 'minimal';
export type PrismaClientOptions = ({
    adapter: runtime.SqlDriverAdapterFactory;
    accelerateUrl?: never;
} | {
    accelerateUrl: string;
    adapter?: never;
}) & {
    errorFormat?: ErrorFormat;
    log?: (LogLevel | LogDefinition)[];
    transactionOptions?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: TransactionIsolationLevel;
    };
    omit?: GlobalOmitConfig;
    comments?: runtime.SqlCommenterPlugin[];
};
export type GlobalOmitConfig = {
    mlbTeam?: Prisma.MlbTeamOmit;
    mlbPlayer?: Prisma.MlbPlayerOmit;
    mlbGame?: Prisma.MlbGameOmit;
    mlbBattingGameStat?: Prisma.MlbBattingGameStatOmit;
    mlbPitchingGameStat?: Prisma.MlbPitchingGameStatOmit;
    playerRestOfSeasonProjection?: Prisma.PlayerRestOfSeasonProjectionOmit;
    playerWeeklyProjection?: Prisma.PlayerWeeklyProjectionOmit;
    fantasyLeague?: Prisma.FantasyLeagueOmit;
    fantasyTeam?: Prisma.FantasyTeamOmit;
    fantasyRoster?: Prisma.FantasyRosterOmit;
    fantasyMatchup?: Prisma.FantasyMatchupOmit;
    fantasyTransaction?: Prisma.FantasyTransactionOmit;
    waiverPriority?: Prisma.WaiverPriorityOmit;
    fantasyDraftResult?: Prisma.FantasyDraftResultOmit;
    draftPickTraded?: Prisma.DraftPickTradedOmit;
    keeperAssignment?: Prisma.KeeperAssignmentOmit;
    matchupSimulation?: Prisma.MatchupSimulationOmit;
    rawRetrosheetDailyLog?: Prisma.RawRetrosheetDailyLogOmit;
    playerIdMap?: Prisma.PlayerIdMapOmit;
    ingestLog?: Prisma.IngestLogOmit;
};
export type LogLevel = 'info' | 'query' | 'warn' | 'error';
export type LogDefinition = {
    level: LogLevel;
    emit: 'stdout' | 'event';
};
export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;
export type GetLogType<T> = CheckIsLogLevel<T extends LogDefinition ? T['level'] : T>;
export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition> ? GetLogType<T[number]> : never;
export type QueryEvent = {
    timestamp: Date;
    query: string;
    params: string;
    duration: number;
    target: string;
};
export type LogEvent = {
    timestamp: Date;
    message: string;
    target: string;
};
export type PrismaAction = 'findUnique' | 'findUniqueOrThrow' | 'findMany' | 'findFirst' | 'findFirstOrThrow' | 'create' | 'createMany' | 'createManyAndReturn' | 'update' | 'updateMany' | 'updateManyAndReturn' | 'upsert' | 'delete' | 'deleteMany' | 'executeRaw' | 'queryRaw' | 'aggregate' | 'count' | 'runCommandRaw' | 'findRaw' | 'groupBy';
export type TransactionClient = Omit<DefaultPrismaClient, runtime.ITXClientDenyList>;
