import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type MlbGameModel = runtime.Types.Result.DefaultSelection<Prisma.$MlbGamePayload>;
export type AggregateMlbGame = {
    _count: MlbGameCountAggregateOutputType | null;
    _avg: MlbGameAvgAggregateOutputType | null;
    _sum: MlbGameSumAggregateOutputType | null;
    _min: MlbGameMinAggregateOutputType | null;
    _max: MlbGameMaxAggregateOutputType | null;
};
export type MlbGameAvgAggregateOutputType = {
    gameId: number | null;
    season: number | null;
    homeTeamId: number | null;
    awayTeamId: number | null;
    attendance: number | null;
    temperature: number | null;
    windSpeed: number | null;
};
export type MlbGameSumAggregateOutputType = {
    gameId: bigint | null;
    season: number | null;
    homeTeamId: number | null;
    awayTeamId: number | null;
    attendance: number | null;
    temperature: number | null;
    windSpeed: number | null;
};
export type MlbGameMinAggregateOutputType = {
    gameId: bigint | null;
    retrosheetGameId: string | null;
    gameDate: Date | null;
    season: number | null;
    parkId: string | null;
    homeTeamId: number | null;
    awayTeamId: number | null;
    attendance: number | null;
    dayNight: string | null;
    temperature: number | null;
    windSpeed: number | null;
    windDirection: string | null;
    weather: string | null;
};
export type MlbGameMaxAggregateOutputType = {
    gameId: bigint | null;
    retrosheetGameId: string | null;
    gameDate: Date | null;
    season: number | null;
    parkId: string | null;
    homeTeamId: number | null;
    awayTeamId: number | null;
    attendance: number | null;
    dayNight: string | null;
    temperature: number | null;
    windSpeed: number | null;
    windDirection: string | null;
    weather: string | null;
};
export type MlbGameCountAggregateOutputType = {
    gameId: number;
    retrosheetGameId: number;
    gameDate: number;
    season: number;
    parkId: number;
    homeTeamId: number;
    awayTeamId: number;
    attendance: number;
    dayNight: number;
    temperature: number;
    windSpeed: number;
    windDirection: number;
    weather: number;
    _all: number;
};
export type MlbGameAvgAggregateInputType = {
    gameId?: true;
    season?: true;
    homeTeamId?: true;
    awayTeamId?: true;
    attendance?: true;
    temperature?: true;
    windSpeed?: true;
};
export type MlbGameSumAggregateInputType = {
    gameId?: true;
    season?: true;
    homeTeamId?: true;
    awayTeamId?: true;
    attendance?: true;
    temperature?: true;
    windSpeed?: true;
};
export type MlbGameMinAggregateInputType = {
    gameId?: true;
    retrosheetGameId?: true;
    gameDate?: true;
    season?: true;
    parkId?: true;
    homeTeamId?: true;
    awayTeamId?: true;
    attendance?: true;
    dayNight?: true;
    temperature?: true;
    windSpeed?: true;
    windDirection?: true;
    weather?: true;
};
export type MlbGameMaxAggregateInputType = {
    gameId?: true;
    retrosheetGameId?: true;
    gameDate?: true;
    season?: true;
    parkId?: true;
    homeTeamId?: true;
    awayTeamId?: true;
    attendance?: true;
    dayNight?: true;
    temperature?: true;
    windSpeed?: true;
    windDirection?: true;
    weather?: true;
};
export type MlbGameCountAggregateInputType = {
    gameId?: true;
    retrosheetGameId?: true;
    gameDate?: true;
    season?: true;
    parkId?: true;
    homeTeamId?: true;
    awayTeamId?: true;
    attendance?: true;
    dayNight?: true;
    temperature?: true;
    windSpeed?: true;
    windDirection?: true;
    weather?: true;
    _all?: true;
};
export type MlbGameAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MlbGameWhereInput;
    orderBy?: Prisma.MlbGameOrderByWithRelationInput | Prisma.MlbGameOrderByWithRelationInput[];
    cursor?: Prisma.MlbGameWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | MlbGameCountAggregateInputType;
    _avg?: MlbGameAvgAggregateInputType;
    _sum?: MlbGameSumAggregateInputType;
    _min?: MlbGameMinAggregateInputType;
    _max?: MlbGameMaxAggregateInputType;
};
export type GetMlbGameAggregateType<T extends MlbGameAggregateArgs> = {
    [P in keyof T & keyof AggregateMlbGame]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMlbGame[P]> : Prisma.GetScalarType<T[P], AggregateMlbGame[P]>;
};
export type MlbGameGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MlbGameWhereInput;
    orderBy?: Prisma.MlbGameOrderByWithAggregationInput | Prisma.MlbGameOrderByWithAggregationInput[];
    by: Prisma.MlbGameScalarFieldEnum[] | Prisma.MlbGameScalarFieldEnum;
    having?: Prisma.MlbGameScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MlbGameCountAggregateInputType | true;
    _avg?: MlbGameAvgAggregateInputType;
    _sum?: MlbGameSumAggregateInputType;
    _min?: MlbGameMinAggregateInputType;
    _max?: MlbGameMaxAggregateInputType;
};
export type MlbGameGroupByOutputType = {
    gameId: bigint;
    retrosheetGameId: string | null;
    gameDate: Date;
    season: number;
    parkId: string | null;
    homeTeamId: number | null;
    awayTeamId: number | null;
    attendance: number | null;
    dayNight: string | null;
    temperature: number | null;
    windSpeed: number | null;
    windDirection: string | null;
    weather: string | null;
    _count: MlbGameCountAggregateOutputType | null;
    _avg: MlbGameAvgAggregateOutputType | null;
    _sum: MlbGameSumAggregateOutputType | null;
    _min: MlbGameMinAggregateOutputType | null;
    _max: MlbGameMaxAggregateOutputType | null;
};
type GetMlbGameGroupByPayload<T extends MlbGameGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MlbGameGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MlbGameGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MlbGameGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MlbGameGroupByOutputType[P]>;
}>>;
export type MlbGameWhereInput = {
    AND?: Prisma.MlbGameWhereInput | Prisma.MlbGameWhereInput[];
    OR?: Prisma.MlbGameWhereInput[];
    NOT?: Prisma.MlbGameWhereInput | Prisma.MlbGameWhereInput[];
    gameId?: Prisma.BigIntFilter<"MlbGame"> | bigint | number;
    retrosheetGameId?: Prisma.StringNullableFilter<"MlbGame"> | string | null;
    gameDate?: Prisma.DateTimeFilter<"MlbGame"> | Date | string;
    season?: Prisma.IntFilter<"MlbGame"> | number;
    parkId?: Prisma.StringNullableFilter<"MlbGame"> | string | null;
    homeTeamId?: Prisma.IntNullableFilter<"MlbGame"> | number | null;
    awayTeamId?: Prisma.IntNullableFilter<"MlbGame"> | number | null;
    attendance?: Prisma.IntNullableFilter<"MlbGame"> | number | null;
    dayNight?: Prisma.StringNullableFilter<"MlbGame"> | string | null;
    temperature?: Prisma.IntNullableFilter<"MlbGame"> | number | null;
    windSpeed?: Prisma.IntNullableFilter<"MlbGame"> | number | null;
    windDirection?: Prisma.StringNullableFilter<"MlbGame"> | string | null;
    weather?: Prisma.StringNullableFilter<"MlbGame"> | string | null;
    homeTeam?: Prisma.XOR<Prisma.MlbTeamNullableScalarRelationFilter, Prisma.MlbTeamWhereInput> | null;
    awayTeam?: Prisma.XOR<Prisma.MlbTeamNullableScalarRelationFilter, Prisma.MlbTeamWhereInput> | null;
    battingStats?: Prisma.MlbBattingGameStatListRelationFilter;
    pitchingStats?: Prisma.MlbPitchingGameStatListRelationFilter;
};
export type MlbGameOrderByWithRelationInput = {
    gameId?: Prisma.SortOrder;
    retrosheetGameId?: Prisma.SortOrderInput | Prisma.SortOrder;
    gameDate?: Prisma.SortOrder;
    season?: Prisma.SortOrder;
    parkId?: Prisma.SortOrderInput | Prisma.SortOrder;
    homeTeamId?: Prisma.SortOrderInput | Prisma.SortOrder;
    awayTeamId?: Prisma.SortOrderInput | Prisma.SortOrder;
    attendance?: Prisma.SortOrderInput | Prisma.SortOrder;
    dayNight?: Prisma.SortOrderInput | Prisma.SortOrder;
    temperature?: Prisma.SortOrderInput | Prisma.SortOrder;
    windSpeed?: Prisma.SortOrderInput | Prisma.SortOrder;
    windDirection?: Prisma.SortOrderInput | Prisma.SortOrder;
    weather?: Prisma.SortOrderInput | Prisma.SortOrder;
    homeTeam?: Prisma.MlbTeamOrderByWithRelationInput;
    awayTeam?: Prisma.MlbTeamOrderByWithRelationInput;
    battingStats?: Prisma.MlbBattingGameStatOrderByRelationAggregateInput;
    pitchingStats?: Prisma.MlbPitchingGameStatOrderByRelationAggregateInput;
};
export type MlbGameWhereUniqueInput = Prisma.AtLeast<{
    gameId?: bigint | number;
    retrosheetGameId?: string;
    AND?: Prisma.MlbGameWhereInput | Prisma.MlbGameWhereInput[];
    OR?: Prisma.MlbGameWhereInput[];
    NOT?: Prisma.MlbGameWhereInput | Prisma.MlbGameWhereInput[];
    gameDate?: Prisma.DateTimeFilter<"MlbGame"> | Date | string;
    season?: Prisma.IntFilter<"MlbGame"> | number;
    parkId?: Prisma.StringNullableFilter<"MlbGame"> | string | null;
    homeTeamId?: Prisma.IntNullableFilter<"MlbGame"> | number | null;
    awayTeamId?: Prisma.IntNullableFilter<"MlbGame"> | number | null;
    attendance?: Prisma.IntNullableFilter<"MlbGame"> | number | null;
    dayNight?: Prisma.StringNullableFilter<"MlbGame"> | string | null;
    temperature?: Prisma.IntNullableFilter<"MlbGame"> | number | null;
    windSpeed?: Prisma.IntNullableFilter<"MlbGame"> | number | null;
    windDirection?: Prisma.StringNullableFilter<"MlbGame"> | string | null;
    weather?: Prisma.StringNullableFilter<"MlbGame"> | string | null;
    homeTeam?: Prisma.XOR<Prisma.MlbTeamNullableScalarRelationFilter, Prisma.MlbTeamWhereInput> | null;
    awayTeam?: Prisma.XOR<Prisma.MlbTeamNullableScalarRelationFilter, Prisma.MlbTeamWhereInput> | null;
    battingStats?: Prisma.MlbBattingGameStatListRelationFilter;
    pitchingStats?: Prisma.MlbPitchingGameStatListRelationFilter;
}, "gameId" | "retrosheetGameId">;
export type MlbGameOrderByWithAggregationInput = {
    gameId?: Prisma.SortOrder;
    retrosheetGameId?: Prisma.SortOrderInput | Prisma.SortOrder;
    gameDate?: Prisma.SortOrder;
    season?: Prisma.SortOrder;
    parkId?: Prisma.SortOrderInput | Prisma.SortOrder;
    homeTeamId?: Prisma.SortOrderInput | Prisma.SortOrder;
    awayTeamId?: Prisma.SortOrderInput | Prisma.SortOrder;
    attendance?: Prisma.SortOrderInput | Prisma.SortOrder;
    dayNight?: Prisma.SortOrderInput | Prisma.SortOrder;
    temperature?: Prisma.SortOrderInput | Prisma.SortOrder;
    windSpeed?: Prisma.SortOrderInput | Prisma.SortOrder;
    windDirection?: Prisma.SortOrderInput | Prisma.SortOrder;
    weather?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.MlbGameCountOrderByAggregateInput;
    _avg?: Prisma.MlbGameAvgOrderByAggregateInput;
    _max?: Prisma.MlbGameMaxOrderByAggregateInput;
    _min?: Prisma.MlbGameMinOrderByAggregateInput;
    _sum?: Prisma.MlbGameSumOrderByAggregateInput;
};
export type MlbGameScalarWhereWithAggregatesInput = {
    AND?: Prisma.MlbGameScalarWhereWithAggregatesInput | Prisma.MlbGameScalarWhereWithAggregatesInput[];
    OR?: Prisma.MlbGameScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MlbGameScalarWhereWithAggregatesInput | Prisma.MlbGameScalarWhereWithAggregatesInput[];
    gameId?: Prisma.BigIntWithAggregatesFilter<"MlbGame"> | bigint | number;
    retrosheetGameId?: Prisma.StringNullableWithAggregatesFilter<"MlbGame"> | string | null;
    gameDate?: Prisma.DateTimeWithAggregatesFilter<"MlbGame"> | Date | string;
    season?: Prisma.IntWithAggregatesFilter<"MlbGame"> | number;
    parkId?: Prisma.StringNullableWithAggregatesFilter<"MlbGame"> | string | null;
    homeTeamId?: Prisma.IntNullableWithAggregatesFilter<"MlbGame"> | number | null;
    awayTeamId?: Prisma.IntNullableWithAggregatesFilter<"MlbGame"> | number | null;
    attendance?: Prisma.IntNullableWithAggregatesFilter<"MlbGame"> | number | null;
    dayNight?: Prisma.StringNullableWithAggregatesFilter<"MlbGame"> | string | null;
    temperature?: Prisma.IntNullableWithAggregatesFilter<"MlbGame"> | number | null;
    windSpeed?: Prisma.IntNullableWithAggregatesFilter<"MlbGame"> | number | null;
    windDirection?: Prisma.StringNullableWithAggregatesFilter<"MlbGame"> | string | null;
    weather?: Prisma.StringNullableWithAggregatesFilter<"MlbGame"> | string | null;
};
export type MlbGameCreateInput = {
    gameId?: bigint | number;
    retrosheetGameId?: string | null;
    gameDate: Date | string;
    season: number;
    parkId?: string | null;
    attendance?: number | null;
    dayNight?: string | null;
    temperature?: number | null;
    windSpeed?: number | null;
    windDirection?: string | null;
    weather?: string | null;
    homeTeam?: Prisma.MlbTeamCreateNestedOneWithoutHomeGamesInput;
    awayTeam?: Prisma.MlbTeamCreateNestedOneWithoutAwayGamesInput;
    battingStats?: Prisma.MlbBattingGameStatCreateNestedManyWithoutGameInput;
    pitchingStats?: Prisma.MlbPitchingGameStatCreateNestedManyWithoutGameInput;
};
export type MlbGameUncheckedCreateInput = {
    gameId?: bigint | number;
    retrosheetGameId?: string | null;
    gameDate: Date | string;
    season: number;
    parkId?: string | null;
    homeTeamId?: number | null;
    awayTeamId?: number | null;
    attendance?: number | null;
    dayNight?: string | null;
    temperature?: number | null;
    windSpeed?: number | null;
    windDirection?: string | null;
    weather?: string | null;
    battingStats?: Prisma.MlbBattingGameStatUncheckedCreateNestedManyWithoutGameInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedCreateNestedManyWithoutGameInput;
};
export type MlbGameUpdateInput = {
    gameId?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    retrosheetGameId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gameDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    season?: Prisma.IntFieldUpdateOperationsInput | number;
    parkId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attendance?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    dayNight?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    temperature?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    windSpeed?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    windDirection?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    weather?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    homeTeam?: Prisma.MlbTeamUpdateOneWithoutHomeGamesNestedInput;
    awayTeam?: Prisma.MlbTeamUpdateOneWithoutAwayGamesNestedInput;
    battingStats?: Prisma.MlbBattingGameStatUpdateManyWithoutGameNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUpdateManyWithoutGameNestedInput;
};
export type MlbGameUncheckedUpdateInput = {
    gameId?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    retrosheetGameId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gameDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    season?: Prisma.IntFieldUpdateOperationsInput | number;
    parkId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    homeTeamId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    awayTeamId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    attendance?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    dayNight?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    temperature?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    windSpeed?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    windDirection?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    weather?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    battingStats?: Prisma.MlbBattingGameStatUncheckedUpdateManyWithoutGameNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedUpdateManyWithoutGameNestedInput;
};
export type MlbGameCreateManyInput = {
    gameId?: bigint | number;
    retrosheetGameId?: string | null;
    gameDate: Date | string;
    season: number;
    parkId?: string | null;
    homeTeamId?: number | null;
    awayTeamId?: number | null;
    attendance?: number | null;
    dayNight?: string | null;
    temperature?: number | null;
    windSpeed?: number | null;
    windDirection?: string | null;
    weather?: string | null;
};
export type MlbGameUpdateManyMutationInput = {
    gameId?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    retrosheetGameId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gameDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    season?: Prisma.IntFieldUpdateOperationsInput | number;
    parkId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attendance?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    dayNight?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    temperature?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    windSpeed?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    windDirection?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    weather?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type MlbGameUncheckedUpdateManyInput = {
    gameId?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    retrosheetGameId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gameDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    season?: Prisma.IntFieldUpdateOperationsInput | number;
    parkId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    homeTeamId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    awayTeamId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    attendance?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    dayNight?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    temperature?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    windSpeed?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    windDirection?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    weather?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type MlbGameListRelationFilter = {
    every?: Prisma.MlbGameWhereInput;
    some?: Prisma.MlbGameWhereInput;
    none?: Prisma.MlbGameWhereInput;
};
export type MlbGameOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type MlbGameCountOrderByAggregateInput = {
    gameId?: Prisma.SortOrder;
    retrosheetGameId?: Prisma.SortOrder;
    gameDate?: Prisma.SortOrder;
    season?: Prisma.SortOrder;
    parkId?: Prisma.SortOrder;
    homeTeamId?: Prisma.SortOrder;
    awayTeamId?: Prisma.SortOrder;
    attendance?: Prisma.SortOrder;
    dayNight?: Prisma.SortOrder;
    temperature?: Prisma.SortOrder;
    windSpeed?: Prisma.SortOrder;
    windDirection?: Prisma.SortOrder;
    weather?: Prisma.SortOrder;
};
export type MlbGameAvgOrderByAggregateInput = {
    gameId?: Prisma.SortOrder;
    season?: Prisma.SortOrder;
    homeTeamId?: Prisma.SortOrder;
    awayTeamId?: Prisma.SortOrder;
    attendance?: Prisma.SortOrder;
    temperature?: Prisma.SortOrder;
    windSpeed?: Prisma.SortOrder;
};
export type MlbGameMaxOrderByAggregateInput = {
    gameId?: Prisma.SortOrder;
    retrosheetGameId?: Prisma.SortOrder;
    gameDate?: Prisma.SortOrder;
    season?: Prisma.SortOrder;
    parkId?: Prisma.SortOrder;
    homeTeamId?: Prisma.SortOrder;
    awayTeamId?: Prisma.SortOrder;
    attendance?: Prisma.SortOrder;
    dayNight?: Prisma.SortOrder;
    temperature?: Prisma.SortOrder;
    windSpeed?: Prisma.SortOrder;
    windDirection?: Prisma.SortOrder;
    weather?: Prisma.SortOrder;
};
export type MlbGameMinOrderByAggregateInput = {
    gameId?: Prisma.SortOrder;
    retrosheetGameId?: Prisma.SortOrder;
    gameDate?: Prisma.SortOrder;
    season?: Prisma.SortOrder;
    parkId?: Prisma.SortOrder;
    homeTeamId?: Prisma.SortOrder;
    awayTeamId?: Prisma.SortOrder;
    attendance?: Prisma.SortOrder;
    dayNight?: Prisma.SortOrder;
    temperature?: Prisma.SortOrder;
    windSpeed?: Prisma.SortOrder;
    windDirection?: Prisma.SortOrder;
    weather?: Prisma.SortOrder;
};
export type MlbGameSumOrderByAggregateInput = {
    gameId?: Prisma.SortOrder;
    season?: Prisma.SortOrder;
    homeTeamId?: Prisma.SortOrder;
    awayTeamId?: Prisma.SortOrder;
    attendance?: Prisma.SortOrder;
    temperature?: Prisma.SortOrder;
    windSpeed?: Prisma.SortOrder;
};
export type MlbGameNullableScalarRelationFilter = {
    is?: Prisma.MlbGameWhereInput | null;
    isNot?: Prisma.MlbGameWhereInput | null;
};
export type MlbGameCreateNestedManyWithoutHomeTeamInput = {
    create?: Prisma.XOR<Prisma.MlbGameCreateWithoutHomeTeamInput, Prisma.MlbGameUncheckedCreateWithoutHomeTeamInput> | Prisma.MlbGameCreateWithoutHomeTeamInput[] | Prisma.MlbGameUncheckedCreateWithoutHomeTeamInput[];
    connectOrCreate?: Prisma.MlbGameCreateOrConnectWithoutHomeTeamInput | Prisma.MlbGameCreateOrConnectWithoutHomeTeamInput[];
    createMany?: Prisma.MlbGameCreateManyHomeTeamInputEnvelope;
    connect?: Prisma.MlbGameWhereUniqueInput | Prisma.MlbGameWhereUniqueInput[];
};
export type MlbGameCreateNestedManyWithoutAwayTeamInput = {
    create?: Prisma.XOR<Prisma.MlbGameCreateWithoutAwayTeamInput, Prisma.MlbGameUncheckedCreateWithoutAwayTeamInput> | Prisma.MlbGameCreateWithoutAwayTeamInput[] | Prisma.MlbGameUncheckedCreateWithoutAwayTeamInput[];
    connectOrCreate?: Prisma.MlbGameCreateOrConnectWithoutAwayTeamInput | Prisma.MlbGameCreateOrConnectWithoutAwayTeamInput[];
    createMany?: Prisma.MlbGameCreateManyAwayTeamInputEnvelope;
    connect?: Prisma.MlbGameWhereUniqueInput | Prisma.MlbGameWhereUniqueInput[];
};
export type MlbGameUncheckedCreateNestedManyWithoutHomeTeamInput = {
    create?: Prisma.XOR<Prisma.MlbGameCreateWithoutHomeTeamInput, Prisma.MlbGameUncheckedCreateWithoutHomeTeamInput> | Prisma.MlbGameCreateWithoutHomeTeamInput[] | Prisma.MlbGameUncheckedCreateWithoutHomeTeamInput[];
    connectOrCreate?: Prisma.MlbGameCreateOrConnectWithoutHomeTeamInput | Prisma.MlbGameCreateOrConnectWithoutHomeTeamInput[];
    createMany?: Prisma.MlbGameCreateManyHomeTeamInputEnvelope;
    connect?: Prisma.MlbGameWhereUniqueInput | Prisma.MlbGameWhereUniqueInput[];
};
export type MlbGameUncheckedCreateNestedManyWithoutAwayTeamInput = {
    create?: Prisma.XOR<Prisma.MlbGameCreateWithoutAwayTeamInput, Prisma.MlbGameUncheckedCreateWithoutAwayTeamInput> | Prisma.MlbGameCreateWithoutAwayTeamInput[] | Prisma.MlbGameUncheckedCreateWithoutAwayTeamInput[];
    connectOrCreate?: Prisma.MlbGameCreateOrConnectWithoutAwayTeamInput | Prisma.MlbGameCreateOrConnectWithoutAwayTeamInput[];
    createMany?: Prisma.MlbGameCreateManyAwayTeamInputEnvelope;
    connect?: Prisma.MlbGameWhereUniqueInput | Prisma.MlbGameWhereUniqueInput[];
};
export type MlbGameUpdateManyWithoutHomeTeamNestedInput = {
    create?: Prisma.XOR<Prisma.MlbGameCreateWithoutHomeTeamInput, Prisma.MlbGameUncheckedCreateWithoutHomeTeamInput> | Prisma.MlbGameCreateWithoutHomeTeamInput[] | Prisma.MlbGameUncheckedCreateWithoutHomeTeamInput[];
    connectOrCreate?: Prisma.MlbGameCreateOrConnectWithoutHomeTeamInput | Prisma.MlbGameCreateOrConnectWithoutHomeTeamInput[];
    upsert?: Prisma.MlbGameUpsertWithWhereUniqueWithoutHomeTeamInput | Prisma.MlbGameUpsertWithWhereUniqueWithoutHomeTeamInput[];
    createMany?: Prisma.MlbGameCreateManyHomeTeamInputEnvelope;
    set?: Prisma.MlbGameWhereUniqueInput | Prisma.MlbGameWhereUniqueInput[];
    disconnect?: Prisma.MlbGameWhereUniqueInput | Prisma.MlbGameWhereUniqueInput[];
    delete?: Prisma.MlbGameWhereUniqueInput | Prisma.MlbGameWhereUniqueInput[];
    connect?: Prisma.MlbGameWhereUniqueInput | Prisma.MlbGameWhereUniqueInput[];
    update?: Prisma.MlbGameUpdateWithWhereUniqueWithoutHomeTeamInput | Prisma.MlbGameUpdateWithWhereUniqueWithoutHomeTeamInput[];
    updateMany?: Prisma.MlbGameUpdateManyWithWhereWithoutHomeTeamInput | Prisma.MlbGameUpdateManyWithWhereWithoutHomeTeamInput[];
    deleteMany?: Prisma.MlbGameScalarWhereInput | Prisma.MlbGameScalarWhereInput[];
};
export type MlbGameUpdateManyWithoutAwayTeamNestedInput = {
    create?: Prisma.XOR<Prisma.MlbGameCreateWithoutAwayTeamInput, Prisma.MlbGameUncheckedCreateWithoutAwayTeamInput> | Prisma.MlbGameCreateWithoutAwayTeamInput[] | Prisma.MlbGameUncheckedCreateWithoutAwayTeamInput[];
    connectOrCreate?: Prisma.MlbGameCreateOrConnectWithoutAwayTeamInput | Prisma.MlbGameCreateOrConnectWithoutAwayTeamInput[];
    upsert?: Prisma.MlbGameUpsertWithWhereUniqueWithoutAwayTeamInput | Prisma.MlbGameUpsertWithWhereUniqueWithoutAwayTeamInput[];
    createMany?: Prisma.MlbGameCreateManyAwayTeamInputEnvelope;
    set?: Prisma.MlbGameWhereUniqueInput | Prisma.MlbGameWhereUniqueInput[];
    disconnect?: Prisma.MlbGameWhereUniqueInput | Prisma.MlbGameWhereUniqueInput[];
    delete?: Prisma.MlbGameWhereUniqueInput | Prisma.MlbGameWhereUniqueInput[];
    connect?: Prisma.MlbGameWhereUniqueInput | Prisma.MlbGameWhereUniqueInput[];
    update?: Prisma.MlbGameUpdateWithWhereUniqueWithoutAwayTeamInput | Prisma.MlbGameUpdateWithWhereUniqueWithoutAwayTeamInput[];
    updateMany?: Prisma.MlbGameUpdateManyWithWhereWithoutAwayTeamInput | Prisma.MlbGameUpdateManyWithWhereWithoutAwayTeamInput[];
    deleteMany?: Prisma.MlbGameScalarWhereInput | Prisma.MlbGameScalarWhereInput[];
};
export type MlbGameUncheckedUpdateManyWithoutHomeTeamNestedInput = {
    create?: Prisma.XOR<Prisma.MlbGameCreateWithoutHomeTeamInput, Prisma.MlbGameUncheckedCreateWithoutHomeTeamInput> | Prisma.MlbGameCreateWithoutHomeTeamInput[] | Prisma.MlbGameUncheckedCreateWithoutHomeTeamInput[];
    connectOrCreate?: Prisma.MlbGameCreateOrConnectWithoutHomeTeamInput | Prisma.MlbGameCreateOrConnectWithoutHomeTeamInput[];
    upsert?: Prisma.MlbGameUpsertWithWhereUniqueWithoutHomeTeamInput | Prisma.MlbGameUpsertWithWhereUniqueWithoutHomeTeamInput[];
    createMany?: Prisma.MlbGameCreateManyHomeTeamInputEnvelope;
    set?: Prisma.MlbGameWhereUniqueInput | Prisma.MlbGameWhereUniqueInput[];
    disconnect?: Prisma.MlbGameWhereUniqueInput | Prisma.MlbGameWhereUniqueInput[];
    delete?: Prisma.MlbGameWhereUniqueInput | Prisma.MlbGameWhereUniqueInput[];
    connect?: Prisma.MlbGameWhereUniqueInput | Prisma.MlbGameWhereUniqueInput[];
    update?: Prisma.MlbGameUpdateWithWhereUniqueWithoutHomeTeamInput | Prisma.MlbGameUpdateWithWhereUniqueWithoutHomeTeamInput[];
    updateMany?: Prisma.MlbGameUpdateManyWithWhereWithoutHomeTeamInput | Prisma.MlbGameUpdateManyWithWhereWithoutHomeTeamInput[];
    deleteMany?: Prisma.MlbGameScalarWhereInput | Prisma.MlbGameScalarWhereInput[];
};
export type MlbGameUncheckedUpdateManyWithoutAwayTeamNestedInput = {
    create?: Prisma.XOR<Prisma.MlbGameCreateWithoutAwayTeamInput, Prisma.MlbGameUncheckedCreateWithoutAwayTeamInput> | Prisma.MlbGameCreateWithoutAwayTeamInput[] | Prisma.MlbGameUncheckedCreateWithoutAwayTeamInput[];
    connectOrCreate?: Prisma.MlbGameCreateOrConnectWithoutAwayTeamInput | Prisma.MlbGameCreateOrConnectWithoutAwayTeamInput[];
    upsert?: Prisma.MlbGameUpsertWithWhereUniqueWithoutAwayTeamInput | Prisma.MlbGameUpsertWithWhereUniqueWithoutAwayTeamInput[];
    createMany?: Prisma.MlbGameCreateManyAwayTeamInputEnvelope;
    set?: Prisma.MlbGameWhereUniqueInput | Prisma.MlbGameWhereUniqueInput[];
    disconnect?: Prisma.MlbGameWhereUniqueInput | Prisma.MlbGameWhereUniqueInput[];
    delete?: Prisma.MlbGameWhereUniqueInput | Prisma.MlbGameWhereUniqueInput[];
    connect?: Prisma.MlbGameWhereUniqueInput | Prisma.MlbGameWhereUniqueInput[];
    update?: Prisma.MlbGameUpdateWithWhereUniqueWithoutAwayTeamInput | Prisma.MlbGameUpdateWithWhereUniqueWithoutAwayTeamInput[];
    updateMany?: Prisma.MlbGameUpdateManyWithWhereWithoutAwayTeamInput | Prisma.MlbGameUpdateManyWithWhereWithoutAwayTeamInput[];
    deleteMany?: Prisma.MlbGameScalarWhereInput | Prisma.MlbGameScalarWhereInput[];
};
export type BigIntFieldUpdateOperationsInput = {
    set?: bigint | number;
    increment?: bigint | number;
    decrement?: bigint | number;
    multiply?: bigint | number;
    divide?: bigint | number;
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type MlbGameCreateNestedOneWithoutBattingStatsInput = {
    create?: Prisma.XOR<Prisma.MlbGameCreateWithoutBattingStatsInput, Prisma.MlbGameUncheckedCreateWithoutBattingStatsInput>;
    connectOrCreate?: Prisma.MlbGameCreateOrConnectWithoutBattingStatsInput;
    connect?: Prisma.MlbGameWhereUniqueInput;
};
export type MlbGameUpdateOneWithoutBattingStatsNestedInput = {
    create?: Prisma.XOR<Prisma.MlbGameCreateWithoutBattingStatsInput, Prisma.MlbGameUncheckedCreateWithoutBattingStatsInput>;
    connectOrCreate?: Prisma.MlbGameCreateOrConnectWithoutBattingStatsInput;
    upsert?: Prisma.MlbGameUpsertWithoutBattingStatsInput;
    disconnect?: Prisma.MlbGameWhereInput | boolean;
    delete?: Prisma.MlbGameWhereInput | boolean;
    connect?: Prisma.MlbGameWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MlbGameUpdateToOneWithWhereWithoutBattingStatsInput, Prisma.MlbGameUpdateWithoutBattingStatsInput>, Prisma.MlbGameUncheckedUpdateWithoutBattingStatsInput>;
};
export type MlbGameCreateNestedOneWithoutPitchingStatsInput = {
    create?: Prisma.XOR<Prisma.MlbGameCreateWithoutPitchingStatsInput, Prisma.MlbGameUncheckedCreateWithoutPitchingStatsInput>;
    connectOrCreate?: Prisma.MlbGameCreateOrConnectWithoutPitchingStatsInput;
    connect?: Prisma.MlbGameWhereUniqueInput;
};
export type MlbGameUpdateOneWithoutPitchingStatsNestedInput = {
    create?: Prisma.XOR<Prisma.MlbGameCreateWithoutPitchingStatsInput, Prisma.MlbGameUncheckedCreateWithoutPitchingStatsInput>;
    connectOrCreate?: Prisma.MlbGameCreateOrConnectWithoutPitchingStatsInput;
    upsert?: Prisma.MlbGameUpsertWithoutPitchingStatsInput;
    disconnect?: Prisma.MlbGameWhereInput | boolean;
    delete?: Prisma.MlbGameWhereInput | boolean;
    connect?: Prisma.MlbGameWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MlbGameUpdateToOneWithWhereWithoutPitchingStatsInput, Prisma.MlbGameUpdateWithoutPitchingStatsInput>, Prisma.MlbGameUncheckedUpdateWithoutPitchingStatsInput>;
};
export type MlbGameCreateWithoutHomeTeamInput = {
    gameId?: bigint | number;
    retrosheetGameId?: string | null;
    gameDate: Date | string;
    season: number;
    parkId?: string | null;
    attendance?: number | null;
    dayNight?: string | null;
    temperature?: number | null;
    windSpeed?: number | null;
    windDirection?: string | null;
    weather?: string | null;
    awayTeam?: Prisma.MlbTeamCreateNestedOneWithoutAwayGamesInput;
    battingStats?: Prisma.MlbBattingGameStatCreateNestedManyWithoutGameInput;
    pitchingStats?: Prisma.MlbPitchingGameStatCreateNestedManyWithoutGameInput;
};
export type MlbGameUncheckedCreateWithoutHomeTeamInput = {
    gameId?: bigint | number;
    retrosheetGameId?: string | null;
    gameDate: Date | string;
    season: number;
    parkId?: string | null;
    awayTeamId?: number | null;
    attendance?: number | null;
    dayNight?: string | null;
    temperature?: number | null;
    windSpeed?: number | null;
    windDirection?: string | null;
    weather?: string | null;
    battingStats?: Prisma.MlbBattingGameStatUncheckedCreateNestedManyWithoutGameInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedCreateNestedManyWithoutGameInput;
};
export type MlbGameCreateOrConnectWithoutHomeTeamInput = {
    where: Prisma.MlbGameWhereUniqueInput;
    create: Prisma.XOR<Prisma.MlbGameCreateWithoutHomeTeamInput, Prisma.MlbGameUncheckedCreateWithoutHomeTeamInput>;
};
export type MlbGameCreateManyHomeTeamInputEnvelope = {
    data: Prisma.MlbGameCreateManyHomeTeamInput | Prisma.MlbGameCreateManyHomeTeamInput[];
    skipDuplicates?: boolean;
};
export type MlbGameCreateWithoutAwayTeamInput = {
    gameId?: bigint | number;
    retrosheetGameId?: string | null;
    gameDate: Date | string;
    season: number;
    parkId?: string | null;
    attendance?: number | null;
    dayNight?: string | null;
    temperature?: number | null;
    windSpeed?: number | null;
    windDirection?: string | null;
    weather?: string | null;
    homeTeam?: Prisma.MlbTeamCreateNestedOneWithoutHomeGamesInput;
    battingStats?: Prisma.MlbBattingGameStatCreateNestedManyWithoutGameInput;
    pitchingStats?: Prisma.MlbPitchingGameStatCreateNestedManyWithoutGameInput;
};
export type MlbGameUncheckedCreateWithoutAwayTeamInput = {
    gameId?: bigint | number;
    retrosheetGameId?: string | null;
    gameDate: Date | string;
    season: number;
    parkId?: string | null;
    homeTeamId?: number | null;
    attendance?: number | null;
    dayNight?: string | null;
    temperature?: number | null;
    windSpeed?: number | null;
    windDirection?: string | null;
    weather?: string | null;
    battingStats?: Prisma.MlbBattingGameStatUncheckedCreateNestedManyWithoutGameInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedCreateNestedManyWithoutGameInput;
};
export type MlbGameCreateOrConnectWithoutAwayTeamInput = {
    where: Prisma.MlbGameWhereUniqueInput;
    create: Prisma.XOR<Prisma.MlbGameCreateWithoutAwayTeamInput, Prisma.MlbGameUncheckedCreateWithoutAwayTeamInput>;
};
export type MlbGameCreateManyAwayTeamInputEnvelope = {
    data: Prisma.MlbGameCreateManyAwayTeamInput | Prisma.MlbGameCreateManyAwayTeamInput[];
    skipDuplicates?: boolean;
};
export type MlbGameUpsertWithWhereUniqueWithoutHomeTeamInput = {
    where: Prisma.MlbGameWhereUniqueInput;
    update: Prisma.XOR<Prisma.MlbGameUpdateWithoutHomeTeamInput, Prisma.MlbGameUncheckedUpdateWithoutHomeTeamInput>;
    create: Prisma.XOR<Prisma.MlbGameCreateWithoutHomeTeamInput, Prisma.MlbGameUncheckedCreateWithoutHomeTeamInput>;
};
export type MlbGameUpdateWithWhereUniqueWithoutHomeTeamInput = {
    where: Prisma.MlbGameWhereUniqueInput;
    data: Prisma.XOR<Prisma.MlbGameUpdateWithoutHomeTeamInput, Prisma.MlbGameUncheckedUpdateWithoutHomeTeamInput>;
};
export type MlbGameUpdateManyWithWhereWithoutHomeTeamInput = {
    where: Prisma.MlbGameScalarWhereInput;
    data: Prisma.XOR<Prisma.MlbGameUpdateManyMutationInput, Prisma.MlbGameUncheckedUpdateManyWithoutHomeTeamInput>;
};
export type MlbGameScalarWhereInput = {
    AND?: Prisma.MlbGameScalarWhereInput | Prisma.MlbGameScalarWhereInput[];
    OR?: Prisma.MlbGameScalarWhereInput[];
    NOT?: Prisma.MlbGameScalarWhereInput | Prisma.MlbGameScalarWhereInput[];
    gameId?: Prisma.BigIntFilter<"MlbGame"> | bigint | number;
    retrosheetGameId?: Prisma.StringNullableFilter<"MlbGame"> | string | null;
    gameDate?: Prisma.DateTimeFilter<"MlbGame"> | Date | string;
    season?: Prisma.IntFilter<"MlbGame"> | number;
    parkId?: Prisma.StringNullableFilter<"MlbGame"> | string | null;
    homeTeamId?: Prisma.IntNullableFilter<"MlbGame"> | number | null;
    awayTeamId?: Prisma.IntNullableFilter<"MlbGame"> | number | null;
    attendance?: Prisma.IntNullableFilter<"MlbGame"> | number | null;
    dayNight?: Prisma.StringNullableFilter<"MlbGame"> | string | null;
    temperature?: Prisma.IntNullableFilter<"MlbGame"> | number | null;
    windSpeed?: Prisma.IntNullableFilter<"MlbGame"> | number | null;
    windDirection?: Prisma.StringNullableFilter<"MlbGame"> | string | null;
    weather?: Prisma.StringNullableFilter<"MlbGame"> | string | null;
};
export type MlbGameUpsertWithWhereUniqueWithoutAwayTeamInput = {
    where: Prisma.MlbGameWhereUniqueInput;
    update: Prisma.XOR<Prisma.MlbGameUpdateWithoutAwayTeamInput, Prisma.MlbGameUncheckedUpdateWithoutAwayTeamInput>;
    create: Prisma.XOR<Prisma.MlbGameCreateWithoutAwayTeamInput, Prisma.MlbGameUncheckedCreateWithoutAwayTeamInput>;
};
export type MlbGameUpdateWithWhereUniqueWithoutAwayTeamInput = {
    where: Prisma.MlbGameWhereUniqueInput;
    data: Prisma.XOR<Prisma.MlbGameUpdateWithoutAwayTeamInput, Prisma.MlbGameUncheckedUpdateWithoutAwayTeamInput>;
};
export type MlbGameUpdateManyWithWhereWithoutAwayTeamInput = {
    where: Prisma.MlbGameScalarWhereInput;
    data: Prisma.XOR<Prisma.MlbGameUpdateManyMutationInput, Prisma.MlbGameUncheckedUpdateManyWithoutAwayTeamInput>;
};
export type MlbGameCreateWithoutBattingStatsInput = {
    gameId?: bigint | number;
    retrosheetGameId?: string | null;
    gameDate: Date | string;
    season: number;
    parkId?: string | null;
    attendance?: number | null;
    dayNight?: string | null;
    temperature?: number | null;
    windSpeed?: number | null;
    windDirection?: string | null;
    weather?: string | null;
    homeTeam?: Prisma.MlbTeamCreateNestedOneWithoutHomeGamesInput;
    awayTeam?: Prisma.MlbTeamCreateNestedOneWithoutAwayGamesInput;
    pitchingStats?: Prisma.MlbPitchingGameStatCreateNestedManyWithoutGameInput;
};
export type MlbGameUncheckedCreateWithoutBattingStatsInput = {
    gameId?: bigint | number;
    retrosheetGameId?: string | null;
    gameDate: Date | string;
    season: number;
    parkId?: string | null;
    homeTeamId?: number | null;
    awayTeamId?: number | null;
    attendance?: number | null;
    dayNight?: string | null;
    temperature?: number | null;
    windSpeed?: number | null;
    windDirection?: string | null;
    weather?: string | null;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedCreateNestedManyWithoutGameInput;
};
export type MlbGameCreateOrConnectWithoutBattingStatsInput = {
    where: Prisma.MlbGameWhereUniqueInput;
    create: Prisma.XOR<Prisma.MlbGameCreateWithoutBattingStatsInput, Prisma.MlbGameUncheckedCreateWithoutBattingStatsInput>;
};
export type MlbGameUpsertWithoutBattingStatsInput = {
    update: Prisma.XOR<Prisma.MlbGameUpdateWithoutBattingStatsInput, Prisma.MlbGameUncheckedUpdateWithoutBattingStatsInput>;
    create: Prisma.XOR<Prisma.MlbGameCreateWithoutBattingStatsInput, Prisma.MlbGameUncheckedCreateWithoutBattingStatsInput>;
    where?: Prisma.MlbGameWhereInput;
};
export type MlbGameUpdateToOneWithWhereWithoutBattingStatsInput = {
    where?: Prisma.MlbGameWhereInput;
    data: Prisma.XOR<Prisma.MlbGameUpdateWithoutBattingStatsInput, Prisma.MlbGameUncheckedUpdateWithoutBattingStatsInput>;
};
export type MlbGameUpdateWithoutBattingStatsInput = {
    gameId?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    retrosheetGameId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gameDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    season?: Prisma.IntFieldUpdateOperationsInput | number;
    parkId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attendance?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    dayNight?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    temperature?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    windSpeed?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    windDirection?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    weather?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    homeTeam?: Prisma.MlbTeamUpdateOneWithoutHomeGamesNestedInput;
    awayTeam?: Prisma.MlbTeamUpdateOneWithoutAwayGamesNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUpdateManyWithoutGameNestedInput;
};
export type MlbGameUncheckedUpdateWithoutBattingStatsInput = {
    gameId?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    retrosheetGameId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gameDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    season?: Prisma.IntFieldUpdateOperationsInput | number;
    parkId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    homeTeamId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    awayTeamId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    attendance?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    dayNight?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    temperature?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    windSpeed?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    windDirection?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    weather?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedUpdateManyWithoutGameNestedInput;
};
export type MlbGameCreateWithoutPitchingStatsInput = {
    gameId?: bigint | number;
    retrosheetGameId?: string | null;
    gameDate: Date | string;
    season: number;
    parkId?: string | null;
    attendance?: number | null;
    dayNight?: string | null;
    temperature?: number | null;
    windSpeed?: number | null;
    windDirection?: string | null;
    weather?: string | null;
    homeTeam?: Prisma.MlbTeamCreateNestedOneWithoutHomeGamesInput;
    awayTeam?: Prisma.MlbTeamCreateNestedOneWithoutAwayGamesInput;
    battingStats?: Prisma.MlbBattingGameStatCreateNestedManyWithoutGameInput;
};
export type MlbGameUncheckedCreateWithoutPitchingStatsInput = {
    gameId?: bigint | number;
    retrosheetGameId?: string | null;
    gameDate: Date | string;
    season: number;
    parkId?: string | null;
    homeTeamId?: number | null;
    awayTeamId?: number | null;
    attendance?: number | null;
    dayNight?: string | null;
    temperature?: number | null;
    windSpeed?: number | null;
    windDirection?: string | null;
    weather?: string | null;
    battingStats?: Prisma.MlbBattingGameStatUncheckedCreateNestedManyWithoutGameInput;
};
export type MlbGameCreateOrConnectWithoutPitchingStatsInput = {
    where: Prisma.MlbGameWhereUniqueInput;
    create: Prisma.XOR<Prisma.MlbGameCreateWithoutPitchingStatsInput, Prisma.MlbGameUncheckedCreateWithoutPitchingStatsInput>;
};
export type MlbGameUpsertWithoutPitchingStatsInput = {
    update: Prisma.XOR<Prisma.MlbGameUpdateWithoutPitchingStatsInput, Prisma.MlbGameUncheckedUpdateWithoutPitchingStatsInput>;
    create: Prisma.XOR<Prisma.MlbGameCreateWithoutPitchingStatsInput, Prisma.MlbGameUncheckedCreateWithoutPitchingStatsInput>;
    where?: Prisma.MlbGameWhereInput;
};
export type MlbGameUpdateToOneWithWhereWithoutPitchingStatsInput = {
    where?: Prisma.MlbGameWhereInput;
    data: Prisma.XOR<Prisma.MlbGameUpdateWithoutPitchingStatsInput, Prisma.MlbGameUncheckedUpdateWithoutPitchingStatsInput>;
};
export type MlbGameUpdateWithoutPitchingStatsInput = {
    gameId?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    retrosheetGameId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gameDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    season?: Prisma.IntFieldUpdateOperationsInput | number;
    parkId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attendance?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    dayNight?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    temperature?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    windSpeed?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    windDirection?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    weather?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    homeTeam?: Prisma.MlbTeamUpdateOneWithoutHomeGamesNestedInput;
    awayTeam?: Prisma.MlbTeamUpdateOneWithoutAwayGamesNestedInput;
    battingStats?: Prisma.MlbBattingGameStatUpdateManyWithoutGameNestedInput;
};
export type MlbGameUncheckedUpdateWithoutPitchingStatsInput = {
    gameId?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    retrosheetGameId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gameDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    season?: Prisma.IntFieldUpdateOperationsInput | number;
    parkId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    homeTeamId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    awayTeamId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    attendance?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    dayNight?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    temperature?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    windSpeed?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    windDirection?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    weather?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    battingStats?: Prisma.MlbBattingGameStatUncheckedUpdateManyWithoutGameNestedInput;
};
export type MlbGameCreateManyHomeTeamInput = {
    gameId?: bigint | number;
    retrosheetGameId?: string | null;
    gameDate: Date | string;
    season: number;
    parkId?: string | null;
    awayTeamId?: number | null;
    attendance?: number | null;
    dayNight?: string | null;
    temperature?: number | null;
    windSpeed?: number | null;
    windDirection?: string | null;
    weather?: string | null;
};
export type MlbGameCreateManyAwayTeamInput = {
    gameId?: bigint | number;
    retrosheetGameId?: string | null;
    gameDate: Date | string;
    season: number;
    parkId?: string | null;
    homeTeamId?: number | null;
    attendance?: number | null;
    dayNight?: string | null;
    temperature?: number | null;
    windSpeed?: number | null;
    windDirection?: string | null;
    weather?: string | null;
};
export type MlbGameUpdateWithoutHomeTeamInput = {
    gameId?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    retrosheetGameId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gameDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    season?: Prisma.IntFieldUpdateOperationsInput | number;
    parkId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attendance?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    dayNight?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    temperature?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    windSpeed?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    windDirection?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    weather?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    awayTeam?: Prisma.MlbTeamUpdateOneWithoutAwayGamesNestedInput;
    battingStats?: Prisma.MlbBattingGameStatUpdateManyWithoutGameNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUpdateManyWithoutGameNestedInput;
};
export type MlbGameUncheckedUpdateWithoutHomeTeamInput = {
    gameId?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    retrosheetGameId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gameDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    season?: Prisma.IntFieldUpdateOperationsInput | number;
    parkId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    awayTeamId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    attendance?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    dayNight?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    temperature?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    windSpeed?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    windDirection?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    weather?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    battingStats?: Prisma.MlbBattingGameStatUncheckedUpdateManyWithoutGameNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedUpdateManyWithoutGameNestedInput;
};
export type MlbGameUncheckedUpdateManyWithoutHomeTeamInput = {
    gameId?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    retrosheetGameId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gameDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    season?: Prisma.IntFieldUpdateOperationsInput | number;
    parkId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    awayTeamId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    attendance?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    dayNight?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    temperature?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    windSpeed?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    windDirection?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    weather?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type MlbGameUpdateWithoutAwayTeamInput = {
    gameId?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    retrosheetGameId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gameDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    season?: Prisma.IntFieldUpdateOperationsInput | number;
    parkId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attendance?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    dayNight?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    temperature?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    windSpeed?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    windDirection?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    weather?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    homeTeam?: Prisma.MlbTeamUpdateOneWithoutHomeGamesNestedInput;
    battingStats?: Prisma.MlbBattingGameStatUpdateManyWithoutGameNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUpdateManyWithoutGameNestedInput;
};
export type MlbGameUncheckedUpdateWithoutAwayTeamInput = {
    gameId?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    retrosheetGameId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gameDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    season?: Prisma.IntFieldUpdateOperationsInput | number;
    parkId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    homeTeamId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    attendance?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    dayNight?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    temperature?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    windSpeed?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    windDirection?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    weather?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    battingStats?: Prisma.MlbBattingGameStatUncheckedUpdateManyWithoutGameNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedUpdateManyWithoutGameNestedInput;
};
export type MlbGameUncheckedUpdateManyWithoutAwayTeamInput = {
    gameId?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    retrosheetGameId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    gameDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    season?: Prisma.IntFieldUpdateOperationsInput | number;
    parkId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    homeTeamId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    attendance?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    dayNight?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    temperature?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    windSpeed?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    windDirection?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    weather?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type MlbGameCountOutputType = {
    battingStats: number;
    pitchingStats: number;
};
export type MlbGameCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    battingStats?: boolean | MlbGameCountOutputTypeCountBattingStatsArgs;
    pitchingStats?: boolean | MlbGameCountOutputTypeCountPitchingStatsArgs;
};
export type MlbGameCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbGameCountOutputTypeSelect<ExtArgs> | null;
};
export type MlbGameCountOutputTypeCountBattingStatsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MlbBattingGameStatWhereInput;
};
export type MlbGameCountOutputTypeCountPitchingStatsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MlbPitchingGameStatWhereInput;
};
export type MlbGameSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    gameId?: boolean;
    retrosheetGameId?: boolean;
    gameDate?: boolean;
    season?: boolean;
    parkId?: boolean;
    homeTeamId?: boolean;
    awayTeamId?: boolean;
    attendance?: boolean;
    dayNight?: boolean;
    temperature?: boolean;
    windSpeed?: boolean;
    windDirection?: boolean;
    weather?: boolean;
    homeTeam?: boolean | Prisma.MlbGame$homeTeamArgs<ExtArgs>;
    awayTeam?: boolean | Prisma.MlbGame$awayTeamArgs<ExtArgs>;
    battingStats?: boolean | Prisma.MlbGame$battingStatsArgs<ExtArgs>;
    pitchingStats?: boolean | Prisma.MlbGame$pitchingStatsArgs<ExtArgs>;
    _count?: boolean | Prisma.MlbGameCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["mlbGame"]>;
export type MlbGameSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    gameId?: boolean;
    retrosheetGameId?: boolean;
    gameDate?: boolean;
    season?: boolean;
    parkId?: boolean;
    homeTeamId?: boolean;
    awayTeamId?: boolean;
    attendance?: boolean;
    dayNight?: boolean;
    temperature?: boolean;
    windSpeed?: boolean;
    windDirection?: boolean;
    weather?: boolean;
    homeTeam?: boolean | Prisma.MlbGame$homeTeamArgs<ExtArgs>;
    awayTeam?: boolean | Prisma.MlbGame$awayTeamArgs<ExtArgs>;
}, ExtArgs["result"]["mlbGame"]>;
export type MlbGameSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    gameId?: boolean;
    retrosheetGameId?: boolean;
    gameDate?: boolean;
    season?: boolean;
    parkId?: boolean;
    homeTeamId?: boolean;
    awayTeamId?: boolean;
    attendance?: boolean;
    dayNight?: boolean;
    temperature?: boolean;
    windSpeed?: boolean;
    windDirection?: boolean;
    weather?: boolean;
    homeTeam?: boolean | Prisma.MlbGame$homeTeamArgs<ExtArgs>;
    awayTeam?: boolean | Prisma.MlbGame$awayTeamArgs<ExtArgs>;
}, ExtArgs["result"]["mlbGame"]>;
export type MlbGameSelectScalar = {
    gameId?: boolean;
    retrosheetGameId?: boolean;
    gameDate?: boolean;
    season?: boolean;
    parkId?: boolean;
    homeTeamId?: boolean;
    awayTeamId?: boolean;
    attendance?: boolean;
    dayNight?: boolean;
    temperature?: boolean;
    windSpeed?: boolean;
    windDirection?: boolean;
    weather?: boolean;
};
export type MlbGameOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"gameId" | "retrosheetGameId" | "gameDate" | "season" | "parkId" | "homeTeamId" | "awayTeamId" | "attendance" | "dayNight" | "temperature" | "windSpeed" | "windDirection" | "weather", ExtArgs["result"]["mlbGame"]>;
export type MlbGameInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    homeTeam?: boolean | Prisma.MlbGame$homeTeamArgs<ExtArgs>;
    awayTeam?: boolean | Prisma.MlbGame$awayTeamArgs<ExtArgs>;
    battingStats?: boolean | Prisma.MlbGame$battingStatsArgs<ExtArgs>;
    pitchingStats?: boolean | Prisma.MlbGame$pitchingStatsArgs<ExtArgs>;
    _count?: boolean | Prisma.MlbGameCountOutputTypeDefaultArgs<ExtArgs>;
};
export type MlbGameIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    homeTeam?: boolean | Prisma.MlbGame$homeTeamArgs<ExtArgs>;
    awayTeam?: boolean | Prisma.MlbGame$awayTeamArgs<ExtArgs>;
};
export type MlbGameIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    homeTeam?: boolean | Prisma.MlbGame$homeTeamArgs<ExtArgs>;
    awayTeam?: boolean | Prisma.MlbGame$awayTeamArgs<ExtArgs>;
};
export type $MlbGamePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MlbGame";
    objects: {
        homeTeam: Prisma.$MlbTeamPayload<ExtArgs> | null;
        awayTeam: Prisma.$MlbTeamPayload<ExtArgs> | null;
        battingStats: Prisma.$MlbBattingGameStatPayload<ExtArgs>[];
        pitchingStats: Prisma.$MlbPitchingGameStatPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        gameId: bigint;
        retrosheetGameId: string | null;
        gameDate: Date;
        season: number;
        parkId: string | null;
        homeTeamId: number | null;
        awayTeamId: number | null;
        attendance: number | null;
        dayNight: string | null;
        temperature: number | null;
        windSpeed: number | null;
        windDirection: string | null;
        weather: string | null;
    }, ExtArgs["result"]["mlbGame"]>;
    composites: {};
};
export type MlbGameGetPayload<S extends boolean | null | undefined | MlbGameDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MlbGamePayload, S>;
export type MlbGameCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MlbGameFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MlbGameCountAggregateInputType | true;
};
export interface MlbGameDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MlbGame'];
        meta: {
            name: 'MlbGame';
        };
    };
    findUnique<T extends MlbGameFindUniqueArgs>(args: Prisma.SelectSubset<T, MlbGameFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MlbGameClient<runtime.Types.Result.GetResult<Prisma.$MlbGamePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends MlbGameFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MlbGameFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MlbGameClient<runtime.Types.Result.GetResult<Prisma.$MlbGamePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends MlbGameFindFirstArgs>(args?: Prisma.SelectSubset<T, MlbGameFindFirstArgs<ExtArgs>>): Prisma.Prisma__MlbGameClient<runtime.Types.Result.GetResult<Prisma.$MlbGamePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends MlbGameFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MlbGameFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MlbGameClient<runtime.Types.Result.GetResult<Prisma.$MlbGamePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends MlbGameFindManyArgs>(args?: Prisma.SelectSubset<T, MlbGameFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MlbGamePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends MlbGameCreateArgs>(args: Prisma.SelectSubset<T, MlbGameCreateArgs<ExtArgs>>): Prisma.Prisma__MlbGameClient<runtime.Types.Result.GetResult<Prisma.$MlbGamePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends MlbGameCreateManyArgs>(args?: Prisma.SelectSubset<T, MlbGameCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends MlbGameCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, MlbGameCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MlbGamePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends MlbGameDeleteArgs>(args: Prisma.SelectSubset<T, MlbGameDeleteArgs<ExtArgs>>): Prisma.Prisma__MlbGameClient<runtime.Types.Result.GetResult<Prisma.$MlbGamePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends MlbGameUpdateArgs>(args: Prisma.SelectSubset<T, MlbGameUpdateArgs<ExtArgs>>): Prisma.Prisma__MlbGameClient<runtime.Types.Result.GetResult<Prisma.$MlbGamePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends MlbGameDeleteManyArgs>(args?: Prisma.SelectSubset<T, MlbGameDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends MlbGameUpdateManyArgs>(args: Prisma.SelectSubset<T, MlbGameUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends MlbGameUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, MlbGameUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MlbGamePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends MlbGameUpsertArgs>(args: Prisma.SelectSubset<T, MlbGameUpsertArgs<ExtArgs>>): Prisma.Prisma__MlbGameClient<runtime.Types.Result.GetResult<Prisma.$MlbGamePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends MlbGameCountArgs>(args?: Prisma.Subset<T, MlbGameCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MlbGameCountAggregateOutputType> : number>;
    aggregate<T extends MlbGameAggregateArgs>(args: Prisma.Subset<T, MlbGameAggregateArgs>): Prisma.PrismaPromise<GetMlbGameAggregateType<T>>;
    groupBy<T extends MlbGameGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MlbGameGroupByArgs['orderBy'];
    } : {
        orderBy?: MlbGameGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MlbGameGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMlbGameGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: MlbGameFieldRefs;
}
export interface Prisma__MlbGameClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    homeTeam<T extends Prisma.MlbGame$homeTeamArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MlbGame$homeTeamArgs<ExtArgs>>): Prisma.Prisma__MlbTeamClient<runtime.Types.Result.GetResult<Prisma.$MlbTeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    awayTeam<T extends Prisma.MlbGame$awayTeamArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MlbGame$awayTeamArgs<ExtArgs>>): Prisma.Prisma__MlbTeamClient<runtime.Types.Result.GetResult<Prisma.$MlbTeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    battingStats<T extends Prisma.MlbGame$battingStatsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MlbGame$battingStatsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MlbBattingGameStatPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    pitchingStats<T extends Prisma.MlbGame$pitchingStatsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MlbGame$pitchingStatsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MlbPitchingGameStatPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface MlbGameFieldRefs {
    readonly gameId: Prisma.FieldRef<"MlbGame", 'BigInt'>;
    readonly retrosheetGameId: Prisma.FieldRef<"MlbGame", 'String'>;
    readonly gameDate: Prisma.FieldRef<"MlbGame", 'DateTime'>;
    readonly season: Prisma.FieldRef<"MlbGame", 'Int'>;
    readonly parkId: Prisma.FieldRef<"MlbGame", 'String'>;
    readonly homeTeamId: Prisma.FieldRef<"MlbGame", 'Int'>;
    readonly awayTeamId: Prisma.FieldRef<"MlbGame", 'Int'>;
    readonly attendance: Prisma.FieldRef<"MlbGame", 'Int'>;
    readonly dayNight: Prisma.FieldRef<"MlbGame", 'String'>;
    readonly temperature: Prisma.FieldRef<"MlbGame", 'Int'>;
    readonly windSpeed: Prisma.FieldRef<"MlbGame", 'Int'>;
    readonly windDirection: Prisma.FieldRef<"MlbGame", 'String'>;
    readonly weather: Prisma.FieldRef<"MlbGame", 'String'>;
}
export type MlbGameFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbGameSelect<ExtArgs> | null;
    omit?: Prisma.MlbGameOmit<ExtArgs> | null;
    include?: Prisma.MlbGameInclude<ExtArgs> | null;
    where: Prisma.MlbGameWhereUniqueInput;
};
export type MlbGameFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbGameSelect<ExtArgs> | null;
    omit?: Prisma.MlbGameOmit<ExtArgs> | null;
    include?: Prisma.MlbGameInclude<ExtArgs> | null;
    where: Prisma.MlbGameWhereUniqueInput;
};
export type MlbGameFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbGameSelect<ExtArgs> | null;
    omit?: Prisma.MlbGameOmit<ExtArgs> | null;
    include?: Prisma.MlbGameInclude<ExtArgs> | null;
    where?: Prisma.MlbGameWhereInput;
    orderBy?: Prisma.MlbGameOrderByWithRelationInput | Prisma.MlbGameOrderByWithRelationInput[];
    cursor?: Prisma.MlbGameWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MlbGameScalarFieldEnum | Prisma.MlbGameScalarFieldEnum[];
};
export type MlbGameFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbGameSelect<ExtArgs> | null;
    omit?: Prisma.MlbGameOmit<ExtArgs> | null;
    include?: Prisma.MlbGameInclude<ExtArgs> | null;
    where?: Prisma.MlbGameWhereInput;
    orderBy?: Prisma.MlbGameOrderByWithRelationInput | Prisma.MlbGameOrderByWithRelationInput[];
    cursor?: Prisma.MlbGameWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MlbGameScalarFieldEnum | Prisma.MlbGameScalarFieldEnum[];
};
export type MlbGameFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbGameSelect<ExtArgs> | null;
    omit?: Prisma.MlbGameOmit<ExtArgs> | null;
    include?: Prisma.MlbGameInclude<ExtArgs> | null;
    where?: Prisma.MlbGameWhereInput;
    orderBy?: Prisma.MlbGameOrderByWithRelationInput | Prisma.MlbGameOrderByWithRelationInput[];
    cursor?: Prisma.MlbGameWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MlbGameScalarFieldEnum | Prisma.MlbGameScalarFieldEnum[];
};
export type MlbGameCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbGameSelect<ExtArgs> | null;
    omit?: Prisma.MlbGameOmit<ExtArgs> | null;
    include?: Prisma.MlbGameInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MlbGameCreateInput, Prisma.MlbGameUncheckedCreateInput>;
};
export type MlbGameCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.MlbGameCreateManyInput | Prisma.MlbGameCreateManyInput[];
    skipDuplicates?: boolean;
};
export type MlbGameCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbGameSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MlbGameOmit<ExtArgs> | null;
    data: Prisma.MlbGameCreateManyInput | Prisma.MlbGameCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.MlbGameIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type MlbGameUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbGameSelect<ExtArgs> | null;
    omit?: Prisma.MlbGameOmit<ExtArgs> | null;
    include?: Prisma.MlbGameInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MlbGameUpdateInput, Prisma.MlbGameUncheckedUpdateInput>;
    where: Prisma.MlbGameWhereUniqueInput;
};
export type MlbGameUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.MlbGameUpdateManyMutationInput, Prisma.MlbGameUncheckedUpdateManyInput>;
    where?: Prisma.MlbGameWhereInput;
    limit?: number;
};
export type MlbGameUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbGameSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MlbGameOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MlbGameUpdateManyMutationInput, Prisma.MlbGameUncheckedUpdateManyInput>;
    where?: Prisma.MlbGameWhereInput;
    limit?: number;
    include?: Prisma.MlbGameIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type MlbGameUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbGameSelect<ExtArgs> | null;
    omit?: Prisma.MlbGameOmit<ExtArgs> | null;
    include?: Prisma.MlbGameInclude<ExtArgs> | null;
    where: Prisma.MlbGameWhereUniqueInput;
    create: Prisma.XOR<Prisma.MlbGameCreateInput, Prisma.MlbGameUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.MlbGameUpdateInput, Prisma.MlbGameUncheckedUpdateInput>;
};
export type MlbGameDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbGameSelect<ExtArgs> | null;
    omit?: Prisma.MlbGameOmit<ExtArgs> | null;
    include?: Prisma.MlbGameInclude<ExtArgs> | null;
    where: Prisma.MlbGameWhereUniqueInput;
};
export type MlbGameDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MlbGameWhereInput;
    limit?: number;
};
export type MlbGame$homeTeamArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbTeamSelect<ExtArgs> | null;
    omit?: Prisma.MlbTeamOmit<ExtArgs> | null;
    include?: Prisma.MlbTeamInclude<ExtArgs> | null;
    where?: Prisma.MlbTeamWhereInput;
};
export type MlbGame$awayTeamArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbTeamSelect<ExtArgs> | null;
    omit?: Prisma.MlbTeamOmit<ExtArgs> | null;
    include?: Prisma.MlbTeamInclude<ExtArgs> | null;
    where?: Prisma.MlbTeamWhereInput;
};
export type MlbGame$battingStatsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbBattingGameStatSelect<ExtArgs> | null;
    omit?: Prisma.MlbBattingGameStatOmit<ExtArgs> | null;
    include?: Prisma.MlbBattingGameStatInclude<ExtArgs> | null;
    where?: Prisma.MlbBattingGameStatWhereInput;
    orderBy?: Prisma.MlbBattingGameStatOrderByWithRelationInput | Prisma.MlbBattingGameStatOrderByWithRelationInput[];
    cursor?: Prisma.MlbBattingGameStatWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MlbBattingGameStatScalarFieldEnum | Prisma.MlbBattingGameStatScalarFieldEnum[];
};
export type MlbGame$pitchingStatsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbPitchingGameStatSelect<ExtArgs> | null;
    omit?: Prisma.MlbPitchingGameStatOmit<ExtArgs> | null;
    include?: Prisma.MlbPitchingGameStatInclude<ExtArgs> | null;
    where?: Prisma.MlbPitchingGameStatWhereInput;
    orderBy?: Prisma.MlbPitchingGameStatOrderByWithRelationInput | Prisma.MlbPitchingGameStatOrderByWithRelationInput[];
    cursor?: Prisma.MlbPitchingGameStatWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MlbPitchingGameStatScalarFieldEnum | Prisma.MlbPitchingGameStatScalarFieldEnum[];
};
export type MlbGameDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbGameSelect<ExtArgs> | null;
    omit?: Prisma.MlbGameOmit<ExtArgs> | null;
    include?: Prisma.MlbGameInclude<ExtArgs> | null;
};
export {};
