import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type MlbTeamModel = runtime.Types.Result.DefaultSelection<Prisma.$MlbTeamPayload>;
export type AggregateMlbTeam = {
    _count: MlbTeamCountAggregateOutputType | null;
    _avg: MlbTeamAvgAggregateOutputType | null;
    _sum: MlbTeamSumAggregateOutputType | null;
    _min: MlbTeamMinAggregateOutputType | null;
    _max: MlbTeamMaxAggregateOutputType | null;
};
export type MlbTeamAvgAggregateOutputType = {
    teamId: number | null;
};
export type MlbTeamSumAggregateOutputType = {
    teamId: number | null;
};
export type MlbTeamMinAggregateOutputType = {
    teamId: number | null;
    retrosheetId: string | null;
    name: string | null;
    league: string | null;
    division: string | null;
};
export type MlbTeamMaxAggregateOutputType = {
    teamId: number | null;
    retrosheetId: string | null;
    name: string | null;
    league: string | null;
    division: string | null;
};
export type MlbTeamCountAggregateOutputType = {
    teamId: number;
    retrosheetId: number;
    name: number;
    league: number;
    division: number;
    _all: number;
};
export type MlbTeamAvgAggregateInputType = {
    teamId?: true;
};
export type MlbTeamSumAggregateInputType = {
    teamId?: true;
};
export type MlbTeamMinAggregateInputType = {
    teamId?: true;
    retrosheetId?: true;
    name?: true;
    league?: true;
    division?: true;
};
export type MlbTeamMaxAggregateInputType = {
    teamId?: true;
    retrosheetId?: true;
    name?: true;
    league?: true;
    division?: true;
};
export type MlbTeamCountAggregateInputType = {
    teamId?: true;
    retrosheetId?: true;
    name?: true;
    league?: true;
    division?: true;
    _all?: true;
};
export type MlbTeamAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MlbTeamWhereInput;
    orderBy?: Prisma.MlbTeamOrderByWithRelationInput | Prisma.MlbTeamOrderByWithRelationInput[];
    cursor?: Prisma.MlbTeamWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | MlbTeamCountAggregateInputType;
    _avg?: MlbTeamAvgAggregateInputType;
    _sum?: MlbTeamSumAggregateInputType;
    _min?: MlbTeamMinAggregateInputType;
    _max?: MlbTeamMaxAggregateInputType;
};
export type GetMlbTeamAggregateType<T extends MlbTeamAggregateArgs> = {
    [P in keyof T & keyof AggregateMlbTeam]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMlbTeam[P]> : Prisma.GetScalarType<T[P], AggregateMlbTeam[P]>;
};
export type MlbTeamGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MlbTeamWhereInput;
    orderBy?: Prisma.MlbTeamOrderByWithAggregationInput | Prisma.MlbTeamOrderByWithAggregationInput[];
    by: Prisma.MlbTeamScalarFieldEnum[] | Prisma.MlbTeamScalarFieldEnum;
    having?: Prisma.MlbTeamScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MlbTeamCountAggregateInputType | true;
    _avg?: MlbTeamAvgAggregateInputType;
    _sum?: MlbTeamSumAggregateInputType;
    _min?: MlbTeamMinAggregateInputType;
    _max?: MlbTeamMaxAggregateInputType;
};
export type MlbTeamGroupByOutputType = {
    teamId: number;
    retrosheetId: string | null;
    name: string | null;
    league: string | null;
    division: string | null;
    _count: MlbTeamCountAggregateOutputType | null;
    _avg: MlbTeamAvgAggregateOutputType | null;
    _sum: MlbTeamSumAggregateOutputType | null;
    _min: MlbTeamMinAggregateOutputType | null;
    _max: MlbTeamMaxAggregateOutputType | null;
};
type GetMlbTeamGroupByPayload<T extends MlbTeamGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MlbTeamGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MlbTeamGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MlbTeamGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MlbTeamGroupByOutputType[P]>;
}>>;
export type MlbTeamWhereInput = {
    AND?: Prisma.MlbTeamWhereInput | Prisma.MlbTeamWhereInput[];
    OR?: Prisma.MlbTeamWhereInput[];
    NOT?: Prisma.MlbTeamWhereInput | Prisma.MlbTeamWhereInput[];
    teamId?: Prisma.IntFilter<"MlbTeam"> | number;
    retrosheetId?: Prisma.StringNullableFilter<"MlbTeam"> | string | null;
    name?: Prisma.StringNullableFilter<"MlbTeam"> | string | null;
    league?: Prisma.StringNullableFilter<"MlbTeam"> | string | null;
    division?: Prisma.StringNullableFilter<"MlbTeam"> | string | null;
    homeGames?: Prisma.MlbGameListRelationFilter;
    awayGames?: Prisma.MlbGameListRelationFilter;
    battingStats?: Prisma.MlbBattingGameStatListRelationFilter;
    pitchingStats?: Prisma.MlbPitchingGameStatListRelationFilter;
};
export type MlbTeamOrderByWithRelationInput = {
    teamId?: Prisma.SortOrder;
    retrosheetId?: Prisma.SortOrderInput | Prisma.SortOrder;
    name?: Prisma.SortOrderInput | Prisma.SortOrder;
    league?: Prisma.SortOrderInput | Prisma.SortOrder;
    division?: Prisma.SortOrderInput | Prisma.SortOrder;
    homeGames?: Prisma.MlbGameOrderByRelationAggregateInput;
    awayGames?: Prisma.MlbGameOrderByRelationAggregateInput;
    battingStats?: Prisma.MlbBattingGameStatOrderByRelationAggregateInput;
    pitchingStats?: Prisma.MlbPitchingGameStatOrderByRelationAggregateInput;
};
export type MlbTeamWhereUniqueInput = Prisma.AtLeast<{
    teamId?: number;
    retrosheetId?: string;
    AND?: Prisma.MlbTeamWhereInput | Prisma.MlbTeamWhereInput[];
    OR?: Prisma.MlbTeamWhereInput[];
    NOT?: Prisma.MlbTeamWhereInput | Prisma.MlbTeamWhereInput[];
    name?: Prisma.StringNullableFilter<"MlbTeam"> | string | null;
    league?: Prisma.StringNullableFilter<"MlbTeam"> | string | null;
    division?: Prisma.StringNullableFilter<"MlbTeam"> | string | null;
    homeGames?: Prisma.MlbGameListRelationFilter;
    awayGames?: Prisma.MlbGameListRelationFilter;
    battingStats?: Prisma.MlbBattingGameStatListRelationFilter;
    pitchingStats?: Prisma.MlbPitchingGameStatListRelationFilter;
}, "teamId" | "retrosheetId">;
export type MlbTeamOrderByWithAggregationInput = {
    teamId?: Prisma.SortOrder;
    retrosheetId?: Prisma.SortOrderInput | Prisma.SortOrder;
    name?: Prisma.SortOrderInput | Prisma.SortOrder;
    league?: Prisma.SortOrderInput | Prisma.SortOrder;
    division?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.MlbTeamCountOrderByAggregateInput;
    _avg?: Prisma.MlbTeamAvgOrderByAggregateInput;
    _max?: Prisma.MlbTeamMaxOrderByAggregateInput;
    _min?: Prisma.MlbTeamMinOrderByAggregateInput;
    _sum?: Prisma.MlbTeamSumOrderByAggregateInput;
};
export type MlbTeamScalarWhereWithAggregatesInput = {
    AND?: Prisma.MlbTeamScalarWhereWithAggregatesInput | Prisma.MlbTeamScalarWhereWithAggregatesInput[];
    OR?: Prisma.MlbTeamScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MlbTeamScalarWhereWithAggregatesInput | Prisma.MlbTeamScalarWhereWithAggregatesInput[];
    teamId?: Prisma.IntWithAggregatesFilter<"MlbTeam"> | number;
    retrosheetId?: Prisma.StringNullableWithAggregatesFilter<"MlbTeam"> | string | null;
    name?: Prisma.StringNullableWithAggregatesFilter<"MlbTeam"> | string | null;
    league?: Prisma.StringNullableWithAggregatesFilter<"MlbTeam"> | string | null;
    division?: Prisma.StringNullableWithAggregatesFilter<"MlbTeam"> | string | null;
};
export type MlbTeamCreateInput = {
    retrosheetId?: string | null;
    name?: string | null;
    league?: string | null;
    division?: string | null;
    homeGames?: Prisma.MlbGameCreateNestedManyWithoutHomeTeamInput;
    awayGames?: Prisma.MlbGameCreateNestedManyWithoutAwayTeamInput;
    battingStats?: Prisma.MlbBattingGameStatCreateNestedManyWithoutTeamInput;
    pitchingStats?: Prisma.MlbPitchingGameStatCreateNestedManyWithoutTeamInput;
};
export type MlbTeamUncheckedCreateInput = {
    teamId?: number;
    retrosheetId?: string | null;
    name?: string | null;
    league?: string | null;
    division?: string | null;
    homeGames?: Prisma.MlbGameUncheckedCreateNestedManyWithoutHomeTeamInput;
    awayGames?: Prisma.MlbGameUncheckedCreateNestedManyWithoutAwayTeamInput;
    battingStats?: Prisma.MlbBattingGameStatUncheckedCreateNestedManyWithoutTeamInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedCreateNestedManyWithoutTeamInput;
};
export type MlbTeamUpdateInput = {
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    division?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    homeGames?: Prisma.MlbGameUpdateManyWithoutHomeTeamNestedInput;
    awayGames?: Prisma.MlbGameUpdateManyWithoutAwayTeamNestedInput;
    battingStats?: Prisma.MlbBattingGameStatUpdateManyWithoutTeamNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUpdateManyWithoutTeamNestedInput;
};
export type MlbTeamUncheckedUpdateInput = {
    teamId?: Prisma.IntFieldUpdateOperationsInput | number;
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    division?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    homeGames?: Prisma.MlbGameUncheckedUpdateManyWithoutHomeTeamNestedInput;
    awayGames?: Prisma.MlbGameUncheckedUpdateManyWithoutAwayTeamNestedInput;
    battingStats?: Prisma.MlbBattingGameStatUncheckedUpdateManyWithoutTeamNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedUpdateManyWithoutTeamNestedInput;
};
export type MlbTeamCreateManyInput = {
    teamId?: number;
    retrosheetId?: string | null;
    name?: string | null;
    league?: string | null;
    division?: string | null;
};
export type MlbTeamUpdateManyMutationInput = {
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    division?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type MlbTeamUncheckedUpdateManyInput = {
    teamId?: Prisma.IntFieldUpdateOperationsInput | number;
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    division?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type MlbTeamCountOrderByAggregateInput = {
    teamId?: Prisma.SortOrder;
    retrosheetId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    league?: Prisma.SortOrder;
    division?: Prisma.SortOrder;
};
export type MlbTeamAvgOrderByAggregateInput = {
    teamId?: Prisma.SortOrder;
};
export type MlbTeamMaxOrderByAggregateInput = {
    teamId?: Prisma.SortOrder;
    retrosheetId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    league?: Prisma.SortOrder;
    division?: Prisma.SortOrder;
};
export type MlbTeamMinOrderByAggregateInput = {
    teamId?: Prisma.SortOrder;
    retrosheetId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    league?: Prisma.SortOrder;
    division?: Prisma.SortOrder;
};
export type MlbTeamSumOrderByAggregateInput = {
    teamId?: Prisma.SortOrder;
};
export type MlbTeamNullableScalarRelationFilter = {
    is?: Prisma.MlbTeamWhereInput | null;
    isNot?: Prisma.MlbTeamWhereInput | null;
};
export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null;
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type MlbTeamCreateNestedOneWithoutHomeGamesInput = {
    create?: Prisma.XOR<Prisma.MlbTeamCreateWithoutHomeGamesInput, Prisma.MlbTeamUncheckedCreateWithoutHomeGamesInput>;
    connectOrCreate?: Prisma.MlbTeamCreateOrConnectWithoutHomeGamesInput;
    connect?: Prisma.MlbTeamWhereUniqueInput;
};
export type MlbTeamCreateNestedOneWithoutAwayGamesInput = {
    create?: Prisma.XOR<Prisma.MlbTeamCreateWithoutAwayGamesInput, Prisma.MlbTeamUncheckedCreateWithoutAwayGamesInput>;
    connectOrCreate?: Prisma.MlbTeamCreateOrConnectWithoutAwayGamesInput;
    connect?: Prisma.MlbTeamWhereUniqueInput;
};
export type MlbTeamUpdateOneWithoutHomeGamesNestedInput = {
    create?: Prisma.XOR<Prisma.MlbTeamCreateWithoutHomeGamesInput, Prisma.MlbTeamUncheckedCreateWithoutHomeGamesInput>;
    connectOrCreate?: Prisma.MlbTeamCreateOrConnectWithoutHomeGamesInput;
    upsert?: Prisma.MlbTeamUpsertWithoutHomeGamesInput;
    disconnect?: Prisma.MlbTeamWhereInput | boolean;
    delete?: Prisma.MlbTeamWhereInput | boolean;
    connect?: Prisma.MlbTeamWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MlbTeamUpdateToOneWithWhereWithoutHomeGamesInput, Prisma.MlbTeamUpdateWithoutHomeGamesInput>, Prisma.MlbTeamUncheckedUpdateWithoutHomeGamesInput>;
};
export type MlbTeamUpdateOneWithoutAwayGamesNestedInput = {
    create?: Prisma.XOR<Prisma.MlbTeamCreateWithoutAwayGamesInput, Prisma.MlbTeamUncheckedCreateWithoutAwayGamesInput>;
    connectOrCreate?: Prisma.MlbTeamCreateOrConnectWithoutAwayGamesInput;
    upsert?: Prisma.MlbTeamUpsertWithoutAwayGamesInput;
    disconnect?: Prisma.MlbTeamWhereInput | boolean;
    delete?: Prisma.MlbTeamWhereInput | boolean;
    connect?: Prisma.MlbTeamWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MlbTeamUpdateToOneWithWhereWithoutAwayGamesInput, Prisma.MlbTeamUpdateWithoutAwayGamesInput>, Prisma.MlbTeamUncheckedUpdateWithoutAwayGamesInput>;
};
export type MlbTeamCreateNestedOneWithoutBattingStatsInput = {
    create?: Prisma.XOR<Prisma.MlbTeamCreateWithoutBattingStatsInput, Prisma.MlbTeamUncheckedCreateWithoutBattingStatsInput>;
    connectOrCreate?: Prisma.MlbTeamCreateOrConnectWithoutBattingStatsInput;
    connect?: Prisma.MlbTeamWhereUniqueInput;
};
export type MlbTeamUpdateOneWithoutBattingStatsNestedInput = {
    create?: Prisma.XOR<Prisma.MlbTeamCreateWithoutBattingStatsInput, Prisma.MlbTeamUncheckedCreateWithoutBattingStatsInput>;
    connectOrCreate?: Prisma.MlbTeamCreateOrConnectWithoutBattingStatsInput;
    upsert?: Prisma.MlbTeamUpsertWithoutBattingStatsInput;
    disconnect?: Prisma.MlbTeamWhereInput | boolean;
    delete?: Prisma.MlbTeamWhereInput | boolean;
    connect?: Prisma.MlbTeamWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MlbTeamUpdateToOneWithWhereWithoutBattingStatsInput, Prisma.MlbTeamUpdateWithoutBattingStatsInput>, Prisma.MlbTeamUncheckedUpdateWithoutBattingStatsInput>;
};
export type MlbTeamCreateNestedOneWithoutPitchingStatsInput = {
    create?: Prisma.XOR<Prisma.MlbTeamCreateWithoutPitchingStatsInput, Prisma.MlbTeamUncheckedCreateWithoutPitchingStatsInput>;
    connectOrCreate?: Prisma.MlbTeamCreateOrConnectWithoutPitchingStatsInput;
    connect?: Prisma.MlbTeamWhereUniqueInput;
};
export type MlbTeamUpdateOneWithoutPitchingStatsNestedInput = {
    create?: Prisma.XOR<Prisma.MlbTeamCreateWithoutPitchingStatsInput, Prisma.MlbTeamUncheckedCreateWithoutPitchingStatsInput>;
    connectOrCreate?: Prisma.MlbTeamCreateOrConnectWithoutPitchingStatsInput;
    upsert?: Prisma.MlbTeamUpsertWithoutPitchingStatsInput;
    disconnect?: Prisma.MlbTeamWhereInput | boolean;
    delete?: Prisma.MlbTeamWhereInput | boolean;
    connect?: Prisma.MlbTeamWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MlbTeamUpdateToOneWithWhereWithoutPitchingStatsInput, Prisma.MlbTeamUpdateWithoutPitchingStatsInput>, Prisma.MlbTeamUncheckedUpdateWithoutPitchingStatsInput>;
};
export type MlbTeamCreateWithoutHomeGamesInput = {
    retrosheetId?: string | null;
    name?: string | null;
    league?: string | null;
    division?: string | null;
    awayGames?: Prisma.MlbGameCreateNestedManyWithoutAwayTeamInput;
    battingStats?: Prisma.MlbBattingGameStatCreateNestedManyWithoutTeamInput;
    pitchingStats?: Prisma.MlbPitchingGameStatCreateNestedManyWithoutTeamInput;
};
export type MlbTeamUncheckedCreateWithoutHomeGamesInput = {
    teamId?: number;
    retrosheetId?: string | null;
    name?: string | null;
    league?: string | null;
    division?: string | null;
    awayGames?: Prisma.MlbGameUncheckedCreateNestedManyWithoutAwayTeamInput;
    battingStats?: Prisma.MlbBattingGameStatUncheckedCreateNestedManyWithoutTeamInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedCreateNestedManyWithoutTeamInput;
};
export type MlbTeamCreateOrConnectWithoutHomeGamesInput = {
    where: Prisma.MlbTeamWhereUniqueInput;
    create: Prisma.XOR<Prisma.MlbTeamCreateWithoutHomeGamesInput, Prisma.MlbTeamUncheckedCreateWithoutHomeGamesInput>;
};
export type MlbTeamCreateWithoutAwayGamesInput = {
    retrosheetId?: string | null;
    name?: string | null;
    league?: string | null;
    division?: string | null;
    homeGames?: Prisma.MlbGameCreateNestedManyWithoutHomeTeamInput;
    battingStats?: Prisma.MlbBattingGameStatCreateNestedManyWithoutTeamInput;
    pitchingStats?: Prisma.MlbPitchingGameStatCreateNestedManyWithoutTeamInput;
};
export type MlbTeamUncheckedCreateWithoutAwayGamesInput = {
    teamId?: number;
    retrosheetId?: string | null;
    name?: string | null;
    league?: string | null;
    division?: string | null;
    homeGames?: Prisma.MlbGameUncheckedCreateNestedManyWithoutHomeTeamInput;
    battingStats?: Prisma.MlbBattingGameStatUncheckedCreateNestedManyWithoutTeamInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedCreateNestedManyWithoutTeamInput;
};
export type MlbTeamCreateOrConnectWithoutAwayGamesInput = {
    where: Prisma.MlbTeamWhereUniqueInput;
    create: Prisma.XOR<Prisma.MlbTeamCreateWithoutAwayGamesInput, Prisma.MlbTeamUncheckedCreateWithoutAwayGamesInput>;
};
export type MlbTeamUpsertWithoutHomeGamesInput = {
    update: Prisma.XOR<Prisma.MlbTeamUpdateWithoutHomeGamesInput, Prisma.MlbTeamUncheckedUpdateWithoutHomeGamesInput>;
    create: Prisma.XOR<Prisma.MlbTeamCreateWithoutHomeGamesInput, Prisma.MlbTeamUncheckedCreateWithoutHomeGamesInput>;
    where?: Prisma.MlbTeamWhereInput;
};
export type MlbTeamUpdateToOneWithWhereWithoutHomeGamesInput = {
    where?: Prisma.MlbTeamWhereInput;
    data: Prisma.XOR<Prisma.MlbTeamUpdateWithoutHomeGamesInput, Prisma.MlbTeamUncheckedUpdateWithoutHomeGamesInput>;
};
export type MlbTeamUpdateWithoutHomeGamesInput = {
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    division?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    awayGames?: Prisma.MlbGameUpdateManyWithoutAwayTeamNestedInput;
    battingStats?: Prisma.MlbBattingGameStatUpdateManyWithoutTeamNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUpdateManyWithoutTeamNestedInput;
};
export type MlbTeamUncheckedUpdateWithoutHomeGamesInput = {
    teamId?: Prisma.IntFieldUpdateOperationsInput | number;
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    division?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    awayGames?: Prisma.MlbGameUncheckedUpdateManyWithoutAwayTeamNestedInput;
    battingStats?: Prisma.MlbBattingGameStatUncheckedUpdateManyWithoutTeamNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedUpdateManyWithoutTeamNestedInput;
};
export type MlbTeamUpsertWithoutAwayGamesInput = {
    update: Prisma.XOR<Prisma.MlbTeamUpdateWithoutAwayGamesInput, Prisma.MlbTeamUncheckedUpdateWithoutAwayGamesInput>;
    create: Prisma.XOR<Prisma.MlbTeamCreateWithoutAwayGamesInput, Prisma.MlbTeamUncheckedCreateWithoutAwayGamesInput>;
    where?: Prisma.MlbTeamWhereInput;
};
export type MlbTeamUpdateToOneWithWhereWithoutAwayGamesInput = {
    where?: Prisma.MlbTeamWhereInput;
    data: Prisma.XOR<Prisma.MlbTeamUpdateWithoutAwayGamesInput, Prisma.MlbTeamUncheckedUpdateWithoutAwayGamesInput>;
};
export type MlbTeamUpdateWithoutAwayGamesInput = {
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    division?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    homeGames?: Prisma.MlbGameUpdateManyWithoutHomeTeamNestedInput;
    battingStats?: Prisma.MlbBattingGameStatUpdateManyWithoutTeamNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUpdateManyWithoutTeamNestedInput;
};
export type MlbTeamUncheckedUpdateWithoutAwayGamesInput = {
    teamId?: Prisma.IntFieldUpdateOperationsInput | number;
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    division?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    homeGames?: Prisma.MlbGameUncheckedUpdateManyWithoutHomeTeamNestedInput;
    battingStats?: Prisma.MlbBattingGameStatUncheckedUpdateManyWithoutTeamNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedUpdateManyWithoutTeamNestedInput;
};
export type MlbTeamCreateWithoutBattingStatsInput = {
    retrosheetId?: string | null;
    name?: string | null;
    league?: string | null;
    division?: string | null;
    homeGames?: Prisma.MlbGameCreateNestedManyWithoutHomeTeamInput;
    awayGames?: Prisma.MlbGameCreateNestedManyWithoutAwayTeamInput;
    pitchingStats?: Prisma.MlbPitchingGameStatCreateNestedManyWithoutTeamInput;
};
export type MlbTeamUncheckedCreateWithoutBattingStatsInput = {
    teamId?: number;
    retrosheetId?: string | null;
    name?: string | null;
    league?: string | null;
    division?: string | null;
    homeGames?: Prisma.MlbGameUncheckedCreateNestedManyWithoutHomeTeamInput;
    awayGames?: Prisma.MlbGameUncheckedCreateNestedManyWithoutAwayTeamInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedCreateNestedManyWithoutTeamInput;
};
export type MlbTeamCreateOrConnectWithoutBattingStatsInput = {
    where: Prisma.MlbTeamWhereUniqueInput;
    create: Prisma.XOR<Prisma.MlbTeamCreateWithoutBattingStatsInput, Prisma.MlbTeamUncheckedCreateWithoutBattingStatsInput>;
};
export type MlbTeamUpsertWithoutBattingStatsInput = {
    update: Prisma.XOR<Prisma.MlbTeamUpdateWithoutBattingStatsInput, Prisma.MlbTeamUncheckedUpdateWithoutBattingStatsInput>;
    create: Prisma.XOR<Prisma.MlbTeamCreateWithoutBattingStatsInput, Prisma.MlbTeamUncheckedCreateWithoutBattingStatsInput>;
    where?: Prisma.MlbTeamWhereInput;
};
export type MlbTeamUpdateToOneWithWhereWithoutBattingStatsInput = {
    where?: Prisma.MlbTeamWhereInput;
    data: Prisma.XOR<Prisma.MlbTeamUpdateWithoutBattingStatsInput, Prisma.MlbTeamUncheckedUpdateWithoutBattingStatsInput>;
};
export type MlbTeamUpdateWithoutBattingStatsInput = {
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    division?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    homeGames?: Prisma.MlbGameUpdateManyWithoutHomeTeamNestedInput;
    awayGames?: Prisma.MlbGameUpdateManyWithoutAwayTeamNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUpdateManyWithoutTeamNestedInput;
};
export type MlbTeamUncheckedUpdateWithoutBattingStatsInput = {
    teamId?: Prisma.IntFieldUpdateOperationsInput | number;
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    division?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    homeGames?: Prisma.MlbGameUncheckedUpdateManyWithoutHomeTeamNestedInput;
    awayGames?: Prisma.MlbGameUncheckedUpdateManyWithoutAwayTeamNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedUpdateManyWithoutTeamNestedInput;
};
export type MlbTeamCreateWithoutPitchingStatsInput = {
    retrosheetId?: string | null;
    name?: string | null;
    league?: string | null;
    division?: string | null;
    homeGames?: Prisma.MlbGameCreateNestedManyWithoutHomeTeamInput;
    awayGames?: Prisma.MlbGameCreateNestedManyWithoutAwayTeamInput;
    battingStats?: Prisma.MlbBattingGameStatCreateNestedManyWithoutTeamInput;
};
export type MlbTeamUncheckedCreateWithoutPitchingStatsInput = {
    teamId?: number;
    retrosheetId?: string | null;
    name?: string | null;
    league?: string | null;
    division?: string | null;
    homeGames?: Prisma.MlbGameUncheckedCreateNestedManyWithoutHomeTeamInput;
    awayGames?: Prisma.MlbGameUncheckedCreateNestedManyWithoutAwayTeamInput;
    battingStats?: Prisma.MlbBattingGameStatUncheckedCreateNestedManyWithoutTeamInput;
};
export type MlbTeamCreateOrConnectWithoutPitchingStatsInput = {
    where: Prisma.MlbTeamWhereUniqueInput;
    create: Prisma.XOR<Prisma.MlbTeamCreateWithoutPitchingStatsInput, Prisma.MlbTeamUncheckedCreateWithoutPitchingStatsInput>;
};
export type MlbTeamUpsertWithoutPitchingStatsInput = {
    update: Prisma.XOR<Prisma.MlbTeamUpdateWithoutPitchingStatsInput, Prisma.MlbTeamUncheckedUpdateWithoutPitchingStatsInput>;
    create: Prisma.XOR<Prisma.MlbTeamCreateWithoutPitchingStatsInput, Prisma.MlbTeamUncheckedCreateWithoutPitchingStatsInput>;
    where?: Prisma.MlbTeamWhereInput;
};
export type MlbTeamUpdateToOneWithWhereWithoutPitchingStatsInput = {
    where?: Prisma.MlbTeamWhereInput;
    data: Prisma.XOR<Prisma.MlbTeamUpdateWithoutPitchingStatsInput, Prisma.MlbTeamUncheckedUpdateWithoutPitchingStatsInput>;
};
export type MlbTeamUpdateWithoutPitchingStatsInput = {
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    division?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    homeGames?: Prisma.MlbGameUpdateManyWithoutHomeTeamNestedInput;
    awayGames?: Prisma.MlbGameUpdateManyWithoutAwayTeamNestedInput;
    battingStats?: Prisma.MlbBattingGameStatUpdateManyWithoutTeamNestedInput;
};
export type MlbTeamUncheckedUpdateWithoutPitchingStatsInput = {
    teamId?: Prisma.IntFieldUpdateOperationsInput | number;
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    division?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    homeGames?: Prisma.MlbGameUncheckedUpdateManyWithoutHomeTeamNestedInput;
    awayGames?: Prisma.MlbGameUncheckedUpdateManyWithoutAwayTeamNestedInput;
    battingStats?: Prisma.MlbBattingGameStatUncheckedUpdateManyWithoutTeamNestedInput;
};
export type MlbTeamCountOutputType = {
    homeGames: number;
    awayGames: number;
    battingStats: number;
    pitchingStats: number;
};
export type MlbTeamCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    homeGames?: boolean | MlbTeamCountOutputTypeCountHomeGamesArgs;
    awayGames?: boolean | MlbTeamCountOutputTypeCountAwayGamesArgs;
    battingStats?: boolean | MlbTeamCountOutputTypeCountBattingStatsArgs;
    pitchingStats?: boolean | MlbTeamCountOutputTypeCountPitchingStatsArgs;
};
export type MlbTeamCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbTeamCountOutputTypeSelect<ExtArgs> | null;
};
export type MlbTeamCountOutputTypeCountHomeGamesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MlbGameWhereInput;
};
export type MlbTeamCountOutputTypeCountAwayGamesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MlbGameWhereInput;
};
export type MlbTeamCountOutputTypeCountBattingStatsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MlbBattingGameStatWhereInput;
};
export type MlbTeamCountOutputTypeCountPitchingStatsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MlbPitchingGameStatWhereInput;
};
export type MlbTeamSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    teamId?: boolean;
    retrosheetId?: boolean;
    name?: boolean;
    league?: boolean;
    division?: boolean;
    homeGames?: boolean | Prisma.MlbTeam$homeGamesArgs<ExtArgs>;
    awayGames?: boolean | Prisma.MlbTeam$awayGamesArgs<ExtArgs>;
    battingStats?: boolean | Prisma.MlbTeam$battingStatsArgs<ExtArgs>;
    pitchingStats?: boolean | Prisma.MlbTeam$pitchingStatsArgs<ExtArgs>;
    _count?: boolean | Prisma.MlbTeamCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["mlbTeam"]>;
export type MlbTeamSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    teamId?: boolean;
    retrosheetId?: boolean;
    name?: boolean;
    league?: boolean;
    division?: boolean;
}, ExtArgs["result"]["mlbTeam"]>;
export type MlbTeamSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    teamId?: boolean;
    retrosheetId?: boolean;
    name?: boolean;
    league?: boolean;
    division?: boolean;
}, ExtArgs["result"]["mlbTeam"]>;
export type MlbTeamSelectScalar = {
    teamId?: boolean;
    retrosheetId?: boolean;
    name?: boolean;
    league?: boolean;
    division?: boolean;
};
export type MlbTeamOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"teamId" | "retrosheetId" | "name" | "league" | "division", ExtArgs["result"]["mlbTeam"]>;
export type MlbTeamInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    homeGames?: boolean | Prisma.MlbTeam$homeGamesArgs<ExtArgs>;
    awayGames?: boolean | Prisma.MlbTeam$awayGamesArgs<ExtArgs>;
    battingStats?: boolean | Prisma.MlbTeam$battingStatsArgs<ExtArgs>;
    pitchingStats?: boolean | Prisma.MlbTeam$pitchingStatsArgs<ExtArgs>;
    _count?: boolean | Prisma.MlbTeamCountOutputTypeDefaultArgs<ExtArgs>;
};
export type MlbTeamIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type MlbTeamIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $MlbTeamPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MlbTeam";
    objects: {
        homeGames: Prisma.$MlbGamePayload<ExtArgs>[];
        awayGames: Prisma.$MlbGamePayload<ExtArgs>[];
        battingStats: Prisma.$MlbBattingGameStatPayload<ExtArgs>[];
        pitchingStats: Prisma.$MlbPitchingGameStatPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        teamId: number;
        retrosheetId: string | null;
        name: string | null;
        league: string | null;
        division: string | null;
    }, ExtArgs["result"]["mlbTeam"]>;
    composites: {};
};
export type MlbTeamGetPayload<S extends boolean | null | undefined | MlbTeamDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MlbTeamPayload, S>;
export type MlbTeamCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MlbTeamFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MlbTeamCountAggregateInputType | true;
};
export interface MlbTeamDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MlbTeam'];
        meta: {
            name: 'MlbTeam';
        };
    };
    findUnique<T extends MlbTeamFindUniqueArgs>(args: Prisma.SelectSubset<T, MlbTeamFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MlbTeamClient<runtime.Types.Result.GetResult<Prisma.$MlbTeamPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends MlbTeamFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MlbTeamFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MlbTeamClient<runtime.Types.Result.GetResult<Prisma.$MlbTeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends MlbTeamFindFirstArgs>(args?: Prisma.SelectSubset<T, MlbTeamFindFirstArgs<ExtArgs>>): Prisma.Prisma__MlbTeamClient<runtime.Types.Result.GetResult<Prisma.$MlbTeamPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends MlbTeamFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MlbTeamFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MlbTeamClient<runtime.Types.Result.GetResult<Prisma.$MlbTeamPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends MlbTeamFindManyArgs>(args?: Prisma.SelectSubset<T, MlbTeamFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MlbTeamPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends MlbTeamCreateArgs>(args: Prisma.SelectSubset<T, MlbTeamCreateArgs<ExtArgs>>): Prisma.Prisma__MlbTeamClient<runtime.Types.Result.GetResult<Prisma.$MlbTeamPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends MlbTeamCreateManyArgs>(args?: Prisma.SelectSubset<T, MlbTeamCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends MlbTeamCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, MlbTeamCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MlbTeamPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends MlbTeamDeleteArgs>(args: Prisma.SelectSubset<T, MlbTeamDeleteArgs<ExtArgs>>): Prisma.Prisma__MlbTeamClient<runtime.Types.Result.GetResult<Prisma.$MlbTeamPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends MlbTeamUpdateArgs>(args: Prisma.SelectSubset<T, MlbTeamUpdateArgs<ExtArgs>>): Prisma.Prisma__MlbTeamClient<runtime.Types.Result.GetResult<Prisma.$MlbTeamPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends MlbTeamDeleteManyArgs>(args?: Prisma.SelectSubset<T, MlbTeamDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends MlbTeamUpdateManyArgs>(args: Prisma.SelectSubset<T, MlbTeamUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends MlbTeamUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, MlbTeamUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MlbTeamPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends MlbTeamUpsertArgs>(args: Prisma.SelectSubset<T, MlbTeamUpsertArgs<ExtArgs>>): Prisma.Prisma__MlbTeamClient<runtime.Types.Result.GetResult<Prisma.$MlbTeamPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends MlbTeamCountArgs>(args?: Prisma.Subset<T, MlbTeamCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MlbTeamCountAggregateOutputType> : number>;
    aggregate<T extends MlbTeamAggregateArgs>(args: Prisma.Subset<T, MlbTeamAggregateArgs>): Prisma.PrismaPromise<GetMlbTeamAggregateType<T>>;
    groupBy<T extends MlbTeamGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MlbTeamGroupByArgs['orderBy'];
    } : {
        orderBy?: MlbTeamGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MlbTeamGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMlbTeamGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: MlbTeamFieldRefs;
}
export interface Prisma__MlbTeamClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    homeGames<T extends Prisma.MlbTeam$homeGamesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MlbTeam$homeGamesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MlbGamePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    awayGames<T extends Prisma.MlbTeam$awayGamesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MlbTeam$awayGamesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MlbGamePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    battingStats<T extends Prisma.MlbTeam$battingStatsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MlbTeam$battingStatsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MlbBattingGameStatPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    pitchingStats<T extends Prisma.MlbTeam$pitchingStatsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MlbTeam$pitchingStatsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MlbPitchingGameStatPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface MlbTeamFieldRefs {
    readonly teamId: Prisma.FieldRef<"MlbTeam", 'Int'>;
    readonly retrosheetId: Prisma.FieldRef<"MlbTeam", 'String'>;
    readonly name: Prisma.FieldRef<"MlbTeam", 'String'>;
    readonly league: Prisma.FieldRef<"MlbTeam", 'String'>;
    readonly division: Prisma.FieldRef<"MlbTeam", 'String'>;
}
export type MlbTeamFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbTeamSelect<ExtArgs> | null;
    omit?: Prisma.MlbTeamOmit<ExtArgs> | null;
    include?: Prisma.MlbTeamInclude<ExtArgs> | null;
    where: Prisma.MlbTeamWhereUniqueInput;
};
export type MlbTeamFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbTeamSelect<ExtArgs> | null;
    omit?: Prisma.MlbTeamOmit<ExtArgs> | null;
    include?: Prisma.MlbTeamInclude<ExtArgs> | null;
    where: Prisma.MlbTeamWhereUniqueInput;
};
export type MlbTeamFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbTeamSelect<ExtArgs> | null;
    omit?: Prisma.MlbTeamOmit<ExtArgs> | null;
    include?: Prisma.MlbTeamInclude<ExtArgs> | null;
    where?: Prisma.MlbTeamWhereInput;
    orderBy?: Prisma.MlbTeamOrderByWithRelationInput | Prisma.MlbTeamOrderByWithRelationInput[];
    cursor?: Prisma.MlbTeamWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MlbTeamScalarFieldEnum | Prisma.MlbTeamScalarFieldEnum[];
};
export type MlbTeamFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbTeamSelect<ExtArgs> | null;
    omit?: Prisma.MlbTeamOmit<ExtArgs> | null;
    include?: Prisma.MlbTeamInclude<ExtArgs> | null;
    where?: Prisma.MlbTeamWhereInput;
    orderBy?: Prisma.MlbTeamOrderByWithRelationInput | Prisma.MlbTeamOrderByWithRelationInput[];
    cursor?: Prisma.MlbTeamWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MlbTeamScalarFieldEnum | Prisma.MlbTeamScalarFieldEnum[];
};
export type MlbTeamFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbTeamSelect<ExtArgs> | null;
    omit?: Prisma.MlbTeamOmit<ExtArgs> | null;
    include?: Prisma.MlbTeamInclude<ExtArgs> | null;
    where?: Prisma.MlbTeamWhereInput;
    orderBy?: Prisma.MlbTeamOrderByWithRelationInput | Prisma.MlbTeamOrderByWithRelationInput[];
    cursor?: Prisma.MlbTeamWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MlbTeamScalarFieldEnum | Prisma.MlbTeamScalarFieldEnum[];
};
export type MlbTeamCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbTeamSelect<ExtArgs> | null;
    omit?: Prisma.MlbTeamOmit<ExtArgs> | null;
    include?: Prisma.MlbTeamInclude<ExtArgs> | null;
    data?: Prisma.XOR<Prisma.MlbTeamCreateInput, Prisma.MlbTeamUncheckedCreateInput>;
};
export type MlbTeamCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.MlbTeamCreateManyInput | Prisma.MlbTeamCreateManyInput[];
    skipDuplicates?: boolean;
};
export type MlbTeamCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbTeamSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MlbTeamOmit<ExtArgs> | null;
    data: Prisma.MlbTeamCreateManyInput | Prisma.MlbTeamCreateManyInput[];
    skipDuplicates?: boolean;
};
export type MlbTeamUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbTeamSelect<ExtArgs> | null;
    omit?: Prisma.MlbTeamOmit<ExtArgs> | null;
    include?: Prisma.MlbTeamInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MlbTeamUpdateInput, Prisma.MlbTeamUncheckedUpdateInput>;
    where: Prisma.MlbTeamWhereUniqueInput;
};
export type MlbTeamUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.MlbTeamUpdateManyMutationInput, Prisma.MlbTeamUncheckedUpdateManyInput>;
    where?: Prisma.MlbTeamWhereInput;
    limit?: number;
};
export type MlbTeamUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbTeamSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MlbTeamOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MlbTeamUpdateManyMutationInput, Prisma.MlbTeamUncheckedUpdateManyInput>;
    where?: Prisma.MlbTeamWhereInput;
    limit?: number;
};
export type MlbTeamUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbTeamSelect<ExtArgs> | null;
    omit?: Prisma.MlbTeamOmit<ExtArgs> | null;
    include?: Prisma.MlbTeamInclude<ExtArgs> | null;
    where: Prisma.MlbTeamWhereUniqueInput;
    create: Prisma.XOR<Prisma.MlbTeamCreateInput, Prisma.MlbTeamUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.MlbTeamUpdateInput, Prisma.MlbTeamUncheckedUpdateInput>;
};
export type MlbTeamDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbTeamSelect<ExtArgs> | null;
    omit?: Prisma.MlbTeamOmit<ExtArgs> | null;
    include?: Prisma.MlbTeamInclude<ExtArgs> | null;
    where: Prisma.MlbTeamWhereUniqueInput;
};
export type MlbTeamDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MlbTeamWhereInput;
    limit?: number;
};
export type MlbTeam$homeGamesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MlbTeam$awayGamesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MlbTeam$battingStatsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MlbTeam$pitchingStatsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MlbTeamDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbTeamSelect<ExtArgs> | null;
    omit?: Prisma.MlbTeamOmit<ExtArgs> | null;
    include?: Prisma.MlbTeamInclude<ExtArgs> | null;
};
export {};
