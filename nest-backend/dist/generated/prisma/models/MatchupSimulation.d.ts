import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type MatchupSimulationModel = runtime.Types.Result.DefaultSelection<Prisma.$MatchupSimulationPayload>;
export type AggregateMatchupSimulation = {
    _count: MatchupSimulationCountAggregateOutputType | null;
    _avg: MatchupSimulationAvgAggregateOutputType | null;
    _sum: MatchupSimulationSumAggregateOutputType | null;
    _min: MatchupSimulationMinAggregateOutputType | null;
    _max: MatchupSimulationMaxAggregateOutputType | null;
};
export type MatchupSimulationAvgAggregateOutputType = {
    week: number | null;
    winProbability: runtime.Decimal | null;
};
export type MatchupSimulationSumAggregateOutputType = {
    week: number | null;
    winProbability: runtime.Decimal | null;
};
export type MatchupSimulationMinAggregateOutputType = {
    id: string | null;
    leagueId: string | null;
    week: number | null;
    teamId: string | null;
    winProbability: runtime.Decimal | null;
    createdAt: Date | null;
};
export type MatchupSimulationMaxAggregateOutputType = {
    id: string | null;
    leagueId: string | null;
    week: number | null;
    teamId: string | null;
    winProbability: runtime.Decimal | null;
    createdAt: Date | null;
};
export type MatchupSimulationCountAggregateOutputType = {
    id: number;
    leagueId: number;
    week: number;
    teamId: number;
    winProbability: number;
    categoryWinProbs: number;
    createdAt: number;
    _all: number;
};
export type MatchupSimulationAvgAggregateInputType = {
    week?: true;
    winProbability?: true;
};
export type MatchupSimulationSumAggregateInputType = {
    week?: true;
    winProbability?: true;
};
export type MatchupSimulationMinAggregateInputType = {
    id?: true;
    leagueId?: true;
    week?: true;
    teamId?: true;
    winProbability?: true;
    createdAt?: true;
};
export type MatchupSimulationMaxAggregateInputType = {
    id?: true;
    leagueId?: true;
    week?: true;
    teamId?: true;
    winProbability?: true;
    createdAt?: true;
};
export type MatchupSimulationCountAggregateInputType = {
    id?: true;
    leagueId?: true;
    week?: true;
    teamId?: true;
    winProbability?: true;
    categoryWinProbs?: true;
    createdAt?: true;
    _all?: true;
};
export type MatchupSimulationAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MatchupSimulationWhereInput;
    orderBy?: Prisma.MatchupSimulationOrderByWithRelationInput | Prisma.MatchupSimulationOrderByWithRelationInput[];
    cursor?: Prisma.MatchupSimulationWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | MatchupSimulationCountAggregateInputType;
    _avg?: MatchupSimulationAvgAggregateInputType;
    _sum?: MatchupSimulationSumAggregateInputType;
    _min?: MatchupSimulationMinAggregateInputType;
    _max?: MatchupSimulationMaxAggregateInputType;
};
export type GetMatchupSimulationAggregateType<T extends MatchupSimulationAggregateArgs> = {
    [P in keyof T & keyof AggregateMatchupSimulation]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMatchupSimulation[P]> : Prisma.GetScalarType<T[P], AggregateMatchupSimulation[P]>;
};
export type MatchupSimulationGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MatchupSimulationWhereInput;
    orderBy?: Prisma.MatchupSimulationOrderByWithAggregationInput | Prisma.MatchupSimulationOrderByWithAggregationInput[];
    by: Prisma.MatchupSimulationScalarFieldEnum[] | Prisma.MatchupSimulationScalarFieldEnum;
    having?: Prisma.MatchupSimulationScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MatchupSimulationCountAggregateInputType | true;
    _avg?: MatchupSimulationAvgAggregateInputType;
    _sum?: MatchupSimulationSumAggregateInputType;
    _min?: MatchupSimulationMinAggregateInputType;
    _max?: MatchupSimulationMaxAggregateInputType;
};
export type MatchupSimulationGroupByOutputType = {
    id: string;
    leagueId: string | null;
    week: number | null;
    teamId: string | null;
    winProbability: runtime.Decimal | null;
    categoryWinProbs: runtime.JsonValue | null;
    createdAt: Date | null;
    _count: MatchupSimulationCountAggregateOutputType | null;
    _avg: MatchupSimulationAvgAggregateOutputType | null;
    _sum: MatchupSimulationSumAggregateOutputType | null;
    _min: MatchupSimulationMinAggregateOutputType | null;
    _max: MatchupSimulationMaxAggregateOutputType | null;
};
type GetMatchupSimulationGroupByPayload<T extends MatchupSimulationGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MatchupSimulationGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MatchupSimulationGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MatchupSimulationGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MatchupSimulationGroupByOutputType[P]>;
}>>;
export type MatchupSimulationWhereInput = {
    AND?: Prisma.MatchupSimulationWhereInput | Prisma.MatchupSimulationWhereInput[];
    OR?: Prisma.MatchupSimulationWhereInput[];
    NOT?: Prisma.MatchupSimulationWhereInput | Prisma.MatchupSimulationWhereInput[];
    id?: Prisma.UuidFilter<"MatchupSimulation"> | string;
    leagueId?: Prisma.UuidNullableFilter<"MatchupSimulation"> | string | null;
    week?: Prisma.IntNullableFilter<"MatchupSimulation"> | number | null;
    teamId?: Prisma.UuidNullableFilter<"MatchupSimulation"> | string | null;
    winProbability?: Prisma.DecimalNullableFilter<"MatchupSimulation"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoryWinProbs?: Prisma.JsonNullableFilter<"MatchupSimulation">;
    createdAt?: Prisma.DateTimeNullableFilter<"MatchupSimulation"> | Date | string | null;
    league?: Prisma.XOR<Prisma.FantasyLeagueNullableScalarRelationFilter, Prisma.FantasyLeagueWhereInput> | null;
    team?: Prisma.XOR<Prisma.FantasyTeamNullableScalarRelationFilter, Prisma.FantasyTeamWhereInput> | null;
};
export type MatchupSimulationOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrderInput | Prisma.SortOrder;
    week?: Prisma.SortOrderInput | Prisma.SortOrder;
    teamId?: Prisma.SortOrderInput | Prisma.SortOrder;
    winProbability?: Prisma.SortOrderInput | Prisma.SortOrder;
    categoryWinProbs?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    league?: Prisma.FantasyLeagueOrderByWithRelationInput;
    team?: Prisma.FantasyTeamOrderByWithRelationInput;
};
export type MatchupSimulationWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.MatchupSimulationWhereInput | Prisma.MatchupSimulationWhereInput[];
    OR?: Prisma.MatchupSimulationWhereInput[];
    NOT?: Prisma.MatchupSimulationWhereInput | Prisma.MatchupSimulationWhereInput[];
    leagueId?: Prisma.UuidNullableFilter<"MatchupSimulation"> | string | null;
    week?: Prisma.IntNullableFilter<"MatchupSimulation"> | number | null;
    teamId?: Prisma.UuidNullableFilter<"MatchupSimulation"> | string | null;
    winProbability?: Prisma.DecimalNullableFilter<"MatchupSimulation"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoryWinProbs?: Prisma.JsonNullableFilter<"MatchupSimulation">;
    createdAt?: Prisma.DateTimeNullableFilter<"MatchupSimulation"> | Date | string | null;
    league?: Prisma.XOR<Prisma.FantasyLeagueNullableScalarRelationFilter, Prisma.FantasyLeagueWhereInput> | null;
    team?: Prisma.XOR<Prisma.FantasyTeamNullableScalarRelationFilter, Prisma.FantasyTeamWhereInput> | null;
}, "id">;
export type MatchupSimulationOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrderInput | Prisma.SortOrder;
    week?: Prisma.SortOrderInput | Prisma.SortOrder;
    teamId?: Prisma.SortOrderInput | Prisma.SortOrder;
    winProbability?: Prisma.SortOrderInput | Prisma.SortOrder;
    categoryWinProbs?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.MatchupSimulationCountOrderByAggregateInput;
    _avg?: Prisma.MatchupSimulationAvgOrderByAggregateInput;
    _max?: Prisma.MatchupSimulationMaxOrderByAggregateInput;
    _min?: Prisma.MatchupSimulationMinOrderByAggregateInput;
    _sum?: Prisma.MatchupSimulationSumOrderByAggregateInput;
};
export type MatchupSimulationScalarWhereWithAggregatesInput = {
    AND?: Prisma.MatchupSimulationScalarWhereWithAggregatesInput | Prisma.MatchupSimulationScalarWhereWithAggregatesInput[];
    OR?: Prisma.MatchupSimulationScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MatchupSimulationScalarWhereWithAggregatesInput | Prisma.MatchupSimulationScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"MatchupSimulation"> | string;
    leagueId?: Prisma.UuidNullableWithAggregatesFilter<"MatchupSimulation"> | string | null;
    week?: Prisma.IntNullableWithAggregatesFilter<"MatchupSimulation"> | number | null;
    teamId?: Prisma.UuidNullableWithAggregatesFilter<"MatchupSimulation"> | string | null;
    winProbability?: Prisma.DecimalNullableWithAggregatesFilter<"MatchupSimulation"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoryWinProbs?: Prisma.JsonNullableWithAggregatesFilter<"MatchupSimulation">;
    createdAt?: Prisma.DateTimeNullableWithAggregatesFilter<"MatchupSimulation"> | Date | string | null;
};
export type MatchupSimulationCreateInput = {
    id?: string;
    week?: number | null;
    winProbability?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoryWinProbs?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutSimulationsInput;
    team?: Prisma.FantasyTeamCreateNestedOneWithoutSimulationsInput;
};
export type MatchupSimulationUncheckedCreateInput = {
    id?: string;
    leagueId?: string | null;
    week?: number | null;
    teamId?: string | null;
    winProbability?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoryWinProbs?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string | null;
};
export type MatchupSimulationUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    week?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    winProbability?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoryWinProbs?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutSimulationsNestedInput;
    team?: Prisma.FantasyTeamUpdateOneWithoutSimulationsNestedInput;
};
export type MatchupSimulationUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    week?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    winProbability?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoryWinProbs?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type MatchupSimulationCreateManyInput = {
    id?: string;
    leagueId?: string | null;
    week?: number | null;
    teamId?: string | null;
    winProbability?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoryWinProbs?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string | null;
};
export type MatchupSimulationUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    week?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    winProbability?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoryWinProbs?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type MatchupSimulationUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    week?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    winProbability?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoryWinProbs?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type MatchupSimulationListRelationFilter = {
    every?: Prisma.MatchupSimulationWhereInput;
    some?: Prisma.MatchupSimulationWhereInput;
    none?: Prisma.MatchupSimulationWhereInput;
};
export type MatchupSimulationOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type MatchupSimulationCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrder;
    week?: Prisma.SortOrder;
    teamId?: Prisma.SortOrder;
    winProbability?: Prisma.SortOrder;
    categoryWinProbs?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type MatchupSimulationAvgOrderByAggregateInput = {
    week?: Prisma.SortOrder;
    winProbability?: Prisma.SortOrder;
};
export type MatchupSimulationMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrder;
    week?: Prisma.SortOrder;
    teamId?: Prisma.SortOrder;
    winProbability?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type MatchupSimulationMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrder;
    week?: Prisma.SortOrder;
    teamId?: Prisma.SortOrder;
    winProbability?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type MatchupSimulationSumOrderByAggregateInput = {
    week?: Prisma.SortOrder;
    winProbability?: Prisma.SortOrder;
};
export type MatchupSimulationCreateNestedManyWithoutLeagueInput = {
    create?: Prisma.XOR<Prisma.MatchupSimulationCreateWithoutLeagueInput, Prisma.MatchupSimulationUncheckedCreateWithoutLeagueInput> | Prisma.MatchupSimulationCreateWithoutLeagueInput[] | Prisma.MatchupSimulationUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.MatchupSimulationCreateOrConnectWithoutLeagueInput | Prisma.MatchupSimulationCreateOrConnectWithoutLeagueInput[];
    createMany?: Prisma.MatchupSimulationCreateManyLeagueInputEnvelope;
    connect?: Prisma.MatchupSimulationWhereUniqueInput | Prisma.MatchupSimulationWhereUniqueInput[];
};
export type MatchupSimulationUncheckedCreateNestedManyWithoutLeagueInput = {
    create?: Prisma.XOR<Prisma.MatchupSimulationCreateWithoutLeagueInput, Prisma.MatchupSimulationUncheckedCreateWithoutLeagueInput> | Prisma.MatchupSimulationCreateWithoutLeagueInput[] | Prisma.MatchupSimulationUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.MatchupSimulationCreateOrConnectWithoutLeagueInput | Prisma.MatchupSimulationCreateOrConnectWithoutLeagueInput[];
    createMany?: Prisma.MatchupSimulationCreateManyLeagueInputEnvelope;
    connect?: Prisma.MatchupSimulationWhereUniqueInput | Prisma.MatchupSimulationWhereUniqueInput[];
};
export type MatchupSimulationUpdateManyWithoutLeagueNestedInput = {
    create?: Prisma.XOR<Prisma.MatchupSimulationCreateWithoutLeagueInput, Prisma.MatchupSimulationUncheckedCreateWithoutLeagueInput> | Prisma.MatchupSimulationCreateWithoutLeagueInput[] | Prisma.MatchupSimulationUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.MatchupSimulationCreateOrConnectWithoutLeagueInput | Prisma.MatchupSimulationCreateOrConnectWithoutLeagueInput[];
    upsert?: Prisma.MatchupSimulationUpsertWithWhereUniqueWithoutLeagueInput | Prisma.MatchupSimulationUpsertWithWhereUniqueWithoutLeagueInput[];
    createMany?: Prisma.MatchupSimulationCreateManyLeagueInputEnvelope;
    set?: Prisma.MatchupSimulationWhereUniqueInput | Prisma.MatchupSimulationWhereUniqueInput[];
    disconnect?: Prisma.MatchupSimulationWhereUniqueInput | Prisma.MatchupSimulationWhereUniqueInput[];
    delete?: Prisma.MatchupSimulationWhereUniqueInput | Prisma.MatchupSimulationWhereUniqueInput[];
    connect?: Prisma.MatchupSimulationWhereUniqueInput | Prisma.MatchupSimulationWhereUniqueInput[];
    update?: Prisma.MatchupSimulationUpdateWithWhereUniqueWithoutLeagueInput | Prisma.MatchupSimulationUpdateWithWhereUniqueWithoutLeagueInput[];
    updateMany?: Prisma.MatchupSimulationUpdateManyWithWhereWithoutLeagueInput | Prisma.MatchupSimulationUpdateManyWithWhereWithoutLeagueInput[];
    deleteMany?: Prisma.MatchupSimulationScalarWhereInput | Prisma.MatchupSimulationScalarWhereInput[];
};
export type MatchupSimulationUncheckedUpdateManyWithoutLeagueNestedInput = {
    create?: Prisma.XOR<Prisma.MatchupSimulationCreateWithoutLeagueInput, Prisma.MatchupSimulationUncheckedCreateWithoutLeagueInput> | Prisma.MatchupSimulationCreateWithoutLeagueInput[] | Prisma.MatchupSimulationUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.MatchupSimulationCreateOrConnectWithoutLeagueInput | Prisma.MatchupSimulationCreateOrConnectWithoutLeagueInput[];
    upsert?: Prisma.MatchupSimulationUpsertWithWhereUniqueWithoutLeagueInput | Prisma.MatchupSimulationUpsertWithWhereUniqueWithoutLeagueInput[];
    createMany?: Prisma.MatchupSimulationCreateManyLeagueInputEnvelope;
    set?: Prisma.MatchupSimulationWhereUniqueInput | Prisma.MatchupSimulationWhereUniqueInput[];
    disconnect?: Prisma.MatchupSimulationWhereUniqueInput | Prisma.MatchupSimulationWhereUniqueInput[];
    delete?: Prisma.MatchupSimulationWhereUniqueInput | Prisma.MatchupSimulationWhereUniqueInput[];
    connect?: Prisma.MatchupSimulationWhereUniqueInput | Prisma.MatchupSimulationWhereUniqueInput[];
    update?: Prisma.MatchupSimulationUpdateWithWhereUniqueWithoutLeagueInput | Prisma.MatchupSimulationUpdateWithWhereUniqueWithoutLeagueInput[];
    updateMany?: Prisma.MatchupSimulationUpdateManyWithWhereWithoutLeagueInput | Prisma.MatchupSimulationUpdateManyWithWhereWithoutLeagueInput[];
    deleteMany?: Prisma.MatchupSimulationScalarWhereInput | Prisma.MatchupSimulationScalarWhereInput[];
};
export type MatchupSimulationCreateNestedManyWithoutTeamInput = {
    create?: Prisma.XOR<Prisma.MatchupSimulationCreateWithoutTeamInput, Prisma.MatchupSimulationUncheckedCreateWithoutTeamInput> | Prisma.MatchupSimulationCreateWithoutTeamInput[] | Prisma.MatchupSimulationUncheckedCreateWithoutTeamInput[];
    connectOrCreate?: Prisma.MatchupSimulationCreateOrConnectWithoutTeamInput | Prisma.MatchupSimulationCreateOrConnectWithoutTeamInput[];
    createMany?: Prisma.MatchupSimulationCreateManyTeamInputEnvelope;
    connect?: Prisma.MatchupSimulationWhereUniqueInput | Prisma.MatchupSimulationWhereUniqueInput[];
};
export type MatchupSimulationUncheckedCreateNestedManyWithoutTeamInput = {
    create?: Prisma.XOR<Prisma.MatchupSimulationCreateWithoutTeamInput, Prisma.MatchupSimulationUncheckedCreateWithoutTeamInput> | Prisma.MatchupSimulationCreateWithoutTeamInput[] | Prisma.MatchupSimulationUncheckedCreateWithoutTeamInput[];
    connectOrCreate?: Prisma.MatchupSimulationCreateOrConnectWithoutTeamInput | Prisma.MatchupSimulationCreateOrConnectWithoutTeamInput[];
    createMany?: Prisma.MatchupSimulationCreateManyTeamInputEnvelope;
    connect?: Prisma.MatchupSimulationWhereUniqueInput | Prisma.MatchupSimulationWhereUniqueInput[];
};
export type MatchupSimulationUpdateManyWithoutTeamNestedInput = {
    create?: Prisma.XOR<Prisma.MatchupSimulationCreateWithoutTeamInput, Prisma.MatchupSimulationUncheckedCreateWithoutTeamInput> | Prisma.MatchupSimulationCreateWithoutTeamInput[] | Prisma.MatchupSimulationUncheckedCreateWithoutTeamInput[];
    connectOrCreate?: Prisma.MatchupSimulationCreateOrConnectWithoutTeamInput | Prisma.MatchupSimulationCreateOrConnectWithoutTeamInput[];
    upsert?: Prisma.MatchupSimulationUpsertWithWhereUniqueWithoutTeamInput | Prisma.MatchupSimulationUpsertWithWhereUniqueWithoutTeamInput[];
    createMany?: Prisma.MatchupSimulationCreateManyTeamInputEnvelope;
    set?: Prisma.MatchupSimulationWhereUniqueInput | Prisma.MatchupSimulationWhereUniqueInput[];
    disconnect?: Prisma.MatchupSimulationWhereUniqueInput | Prisma.MatchupSimulationWhereUniqueInput[];
    delete?: Prisma.MatchupSimulationWhereUniqueInput | Prisma.MatchupSimulationWhereUniqueInput[];
    connect?: Prisma.MatchupSimulationWhereUniqueInput | Prisma.MatchupSimulationWhereUniqueInput[];
    update?: Prisma.MatchupSimulationUpdateWithWhereUniqueWithoutTeamInput | Prisma.MatchupSimulationUpdateWithWhereUniqueWithoutTeamInput[];
    updateMany?: Prisma.MatchupSimulationUpdateManyWithWhereWithoutTeamInput | Prisma.MatchupSimulationUpdateManyWithWhereWithoutTeamInput[];
    deleteMany?: Prisma.MatchupSimulationScalarWhereInput | Prisma.MatchupSimulationScalarWhereInput[];
};
export type MatchupSimulationUncheckedUpdateManyWithoutTeamNestedInput = {
    create?: Prisma.XOR<Prisma.MatchupSimulationCreateWithoutTeamInput, Prisma.MatchupSimulationUncheckedCreateWithoutTeamInput> | Prisma.MatchupSimulationCreateWithoutTeamInput[] | Prisma.MatchupSimulationUncheckedCreateWithoutTeamInput[];
    connectOrCreate?: Prisma.MatchupSimulationCreateOrConnectWithoutTeamInput | Prisma.MatchupSimulationCreateOrConnectWithoutTeamInput[];
    upsert?: Prisma.MatchupSimulationUpsertWithWhereUniqueWithoutTeamInput | Prisma.MatchupSimulationUpsertWithWhereUniqueWithoutTeamInput[];
    createMany?: Prisma.MatchupSimulationCreateManyTeamInputEnvelope;
    set?: Prisma.MatchupSimulationWhereUniqueInput | Prisma.MatchupSimulationWhereUniqueInput[];
    disconnect?: Prisma.MatchupSimulationWhereUniqueInput | Prisma.MatchupSimulationWhereUniqueInput[];
    delete?: Prisma.MatchupSimulationWhereUniqueInput | Prisma.MatchupSimulationWhereUniqueInput[];
    connect?: Prisma.MatchupSimulationWhereUniqueInput | Prisma.MatchupSimulationWhereUniqueInput[];
    update?: Prisma.MatchupSimulationUpdateWithWhereUniqueWithoutTeamInput | Prisma.MatchupSimulationUpdateWithWhereUniqueWithoutTeamInput[];
    updateMany?: Prisma.MatchupSimulationUpdateManyWithWhereWithoutTeamInput | Prisma.MatchupSimulationUpdateManyWithWhereWithoutTeamInput[];
    deleteMany?: Prisma.MatchupSimulationScalarWhereInput | Prisma.MatchupSimulationScalarWhereInput[];
};
export type MatchupSimulationCreateWithoutLeagueInput = {
    id?: string;
    week?: number | null;
    winProbability?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoryWinProbs?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string | null;
    team?: Prisma.FantasyTeamCreateNestedOneWithoutSimulationsInput;
};
export type MatchupSimulationUncheckedCreateWithoutLeagueInput = {
    id?: string;
    week?: number | null;
    teamId?: string | null;
    winProbability?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoryWinProbs?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string | null;
};
export type MatchupSimulationCreateOrConnectWithoutLeagueInput = {
    where: Prisma.MatchupSimulationWhereUniqueInput;
    create: Prisma.XOR<Prisma.MatchupSimulationCreateWithoutLeagueInput, Prisma.MatchupSimulationUncheckedCreateWithoutLeagueInput>;
};
export type MatchupSimulationCreateManyLeagueInputEnvelope = {
    data: Prisma.MatchupSimulationCreateManyLeagueInput | Prisma.MatchupSimulationCreateManyLeagueInput[];
    skipDuplicates?: boolean;
};
export type MatchupSimulationUpsertWithWhereUniqueWithoutLeagueInput = {
    where: Prisma.MatchupSimulationWhereUniqueInput;
    update: Prisma.XOR<Prisma.MatchupSimulationUpdateWithoutLeagueInput, Prisma.MatchupSimulationUncheckedUpdateWithoutLeagueInput>;
    create: Prisma.XOR<Prisma.MatchupSimulationCreateWithoutLeagueInput, Prisma.MatchupSimulationUncheckedCreateWithoutLeagueInput>;
};
export type MatchupSimulationUpdateWithWhereUniqueWithoutLeagueInput = {
    where: Prisma.MatchupSimulationWhereUniqueInput;
    data: Prisma.XOR<Prisma.MatchupSimulationUpdateWithoutLeagueInput, Prisma.MatchupSimulationUncheckedUpdateWithoutLeagueInput>;
};
export type MatchupSimulationUpdateManyWithWhereWithoutLeagueInput = {
    where: Prisma.MatchupSimulationScalarWhereInput;
    data: Prisma.XOR<Prisma.MatchupSimulationUpdateManyMutationInput, Prisma.MatchupSimulationUncheckedUpdateManyWithoutLeagueInput>;
};
export type MatchupSimulationScalarWhereInput = {
    AND?: Prisma.MatchupSimulationScalarWhereInput | Prisma.MatchupSimulationScalarWhereInput[];
    OR?: Prisma.MatchupSimulationScalarWhereInput[];
    NOT?: Prisma.MatchupSimulationScalarWhereInput | Prisma.MatchupSimulationScalarWhereInput[];
    id?: Prisma.UuidFilter<"MatchupSimulation"> | string;
    leagueId?: Prisma.UuidNullableFilter<"MatchupSimulation"> | string | null;
    week?: Prisma.IntNullableFilter<"MatchupSimulation"> | number | null;
    teamId?: Prisma.UuidNullableFilter<"MatchupSimulation"> | string | null;
    winProbability?: Prisma.DecimalNullableFilter<"MatchupSimulation"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoryWinProbs?: Prisma.JsonNullableFilter<"MatchupSimulation">;
    createdAt?: Prisma.DateTimeNullableFilter<"MatchupSimulation"> | Date | string | null;
};
export type MatchupSimulationCreateWithoutTeamInput = {
    id?: string;
    week?: number | null;
    winProbability?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoryWinProbs?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutSimulationsInput;
};
export type MatchupSimulationUncheckedCreateWithoutTeamInput = {
    id?: string;
    leagueId?: string | null;
    week?: number | null;
    winProbability?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoryWinProbs?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string | null;
};
export type MatchupSimulationCreateOrConnectWithoutTeamInput = {
    where: Prisma.MatchupSimulationWhereUniqueInput;
    create: Prisma.XOR<Prisma.MatchupSimulationCreateWithoutTeamInput, Prisma.MatchupSimulationUncheckedCreateWithoutTeamInput>;
};
export type MatchupSimulationCreateManyTeamInputEnvelope = {
    data: Prisma.MatchupSimulationCreateManyTeamInput | Prisma.MatchupSimulationCreateManyTeamInput[];
    skipDuplicates?: boolean;
};
export type MatchupSimulationUpsertWithWhereUniqueWithoutTeamInput = {
    where: Prisma.MatchupSimulationWhereUniqueInput;
    update: Prisma.XOR<Prisma.MatchupSimulationUpdateWithoutTeamInput, Prisma.MatchupSimulationUncheckedUpdateWithoutTeamInput>;
    create: Prisma.XOR<Prisma.MatchupSimulationCreateWithoutTeamInput, Prisma.MatchupSimulationUncheckedCreateWithoutTeamInput>;
};
export type MatchupSimulationUpdateWithWhereUniqueWithoutTeamInput = {
    where: Prisma.MatchupSimulationWhereUniqueInput;
    data: Prisma.XOR<Prisma.MatchupSimulationUpdateWithoutTeamInput, Prisma.MatchupSimulationUncheckedUpdateWithoutTeamInput>;
};
export type MatchupSimulationUpdateManyWithWhereWithoutTeamInput = {
    where: Prisma.MatchupSimulationScalarWhereInput;
    data: Prisma.XOR<Prisma.MatchupSimulationUpdateManyMutationInput, Prisma.MatchupSimulationUncheckedUpdateManyWithoutTeamInput>;
};
export type MatchupSimulationCreateManyLeagueInput = {
    id?: string;
    week?: number | null;
    teamId?: string | null;
    winProbability?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoryWinProbs?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string | null;
};
export type MatchupSimulationUpdateWithoutLeagueInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    week?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    winProbability?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoryWinProbs?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    team?: Prisma.FantasyTeamUpdateOneWithoutSimulationsNestedInput;
};
export type MatchupSimulationUncheckedUpdateWithoutLeagueInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    week?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    winProbability?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoryWinProbs?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type MatchupSimulationUncheckedUpdateManyWithoutLeagueInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    week?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    winProbability?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoryWinProbs?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type MatchupSimulationCreateManyTeamInput = {
    id?: string;
    leagueId?: string | null;
    week?: number | null;
    winProbability?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoryWinProbs?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string | null;
};
export type MatchupSimulationUpdateWithoutTeamInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    week?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    winProbability?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoryWinProbs?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutSimulationsNestedInput;
};
export type MatchupSimulationUncheckedUpdateWithoutTeamInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    week?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    winProbability?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoryWinProbs?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type MatchupSimulationUncheckedUpdateManyWithoutTeamInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    week?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    winProbability?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoryWinProbs?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type MatchupSimulationSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    leagueId?: boolean;
    week?: boolean;
    teamId?: boolean;
    winProbability?: boolean;
    categoryWinProbs?: boolean;
    createdAt?: boolean;
    league?: boolean | Prisma.MatchupSimulation$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.MatchupSimulation$teamArgs<ExtArgs>;
}, ExtArgs["result"]["matchupSimulation"]>;
export type MatchupSimulationSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    leagueId?: boolean;
    week?: boolean;
    teamId?: boolean;
    winProbability?: boolean;
    categoryWinProbs?: boolean;
    createdAt?: boolean;
    league?: boolean | Prisma.MatchupSimulation$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.MatchupSimulation$teamArgs<ExtArgs>;
}, ExtArgs["result"]["matchupSimulation"]>;
export type MatchupSimulationSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    leagueId?: boolean;
    week?: boolean;
    teamId?: boolean;
    winProbability?: boolean;
    categoryWinProbs?: boolean;
    createdAt?: boolean;
    league?: boolean | Prisma.MatchupSimulation$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.MatchupSimulation$teamArgs<ExtArgs>;
}, ExtArgs["result"]["matchupSimulation"]>;
export type MatchupSimulationSelectScalar = {
    id?: boolean;
    leagueId?: boolean;
    week?: boolean;
    teamId?: boolean;
    winProbability?: boolean;
    categoryWinProbs?: boolean;
    createdAt?: boolean;
};
export type MatchupSimulationOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "leagueId" | "week" | "teamId" | "winProbability" | "categoryWinProbs" | "createdAt", ExtArgs["result"]["matchupSimulation"]>;
export type MatchupSimulationInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    league?: boolean | Prisma.MatchupSimulation$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.MatchupSimulation$teamArgs<ExtArgs>;
};
export type MatchupSimulationIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    league?: boolean | Prisma.MatchupSimulation$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.MatchupSimulation$teamArgs<ExtArgs>;
};
export type MatchupSimulationIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    league?: boolean | Prisma.MatchupSimulation$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.MatchupSimulation$teamArgs<ExtArgs>;
};
export type $MatchupSimulationPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MatchupSimulation";
    objects: {
        league: Prisma.$FantasyLeaguePayload<ExtArgs> | null;
        team: Prisma.$FantasyTeamPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        leagueId: string | null;
        week: number | null;
        teamId: string | null;
        winProbability: runtime.Decimal | null;
        categoryWinProbs: runtime.JsonValue | null;
        createdAt: Date | null;
    }, ExtArgs["result"]["matchupSimulation"]>;
    composites: {};
};
export type MatchupSimulationGetPayload<S extends boolean | null | undefined | MatchupSimulationDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MatchupSimulationPayload, S>;
export type MatchupSimulationCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MatchupSimulationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MatchupSimulationCountAggregateInputType | true;
};
export interface MatchupSimulationDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MatchupSimulation'];
        meta: {
            name: 'MatchupSimulation';
        };
    };
    findUnique<T extends MatchupSimulationFindUniqueArgs>(args: Prisma.SelectSubset<T, MatchupSimulationFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MatchupSimulationClient<runtime.Types.Result.GetResult<Prisma.$MatchupSimulationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends MatchupSimulationFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MatchupSimulationFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MatchupSimulationClient<runtime.Types.Result.GetResult<Prisma.$MatchupSimulationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends MatchupSimulationFindFirstArgs>(args?: Prisma.SelectSubset<T, MatchupSimulationFindFirstArgs<ExtArgs>>): Prisma.Prisma__MatchupSimulationClient<runtime.Types.Result.GetResult<Prisma.$MatchupSimulationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends MatchupSimulationFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MatchupSimulationFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MatchupSimulationClient<runtime.Types.Result.GetResult<Prisma.$MatchupSimulationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends MatchupSimulationFindManyArgs>(args?: Prisma.SelectSubset<T, MatchupSimulationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MatchupSimulationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends MatchupSimulationCreateArgs>(args: Prisma.SelectSubset<T, MatchupSimulationCreateArgs<ExtArgs>>): Prisma.Prisma__MatchupSimulationClient<runtime.Types.Result.GetResult<Prisma.$MatchupSimulationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends MatchupSimulationCreateManyArgs>(args?: Prisma.SelectSubset<T, MatchupSimulationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends MatchupSimulationCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, MatchupSimulationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MatchupSimulationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends MatchupSimulationDeleteArgs>(args: Prisma.SelectSubset<T, MatchupSimulationDeleteArgs<ExtArgs>>): Prisma.Prisma__MatchupSimulationClient<runtime.Types.Result.GetResult<Prisma.$MatchupSimulationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends MatchupSimulationUpdateArgs>(args: Prisma.SelectSubset<T, MatchupSimulationUpdateArgs<ExtArgs>>): Prisma.Prisma__MatchupSimulationClient<runtime.Types.Result.GetResult<Prisma.$MatchupSimulationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends MatchupSimulationDeleteManyArgs>(args?: Prisma.SelectSubset<T, MatchupSimulationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends MatchupSimulationUpdateManyArgs>(args: Prisma.SelectSubset<T, MatchupSimulationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends MatchupSimulationUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, MatchupSimulationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MatchupSimulationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends MatchupSimulationUpsertArgs>(args: Prisma.SelectSubset<T, MatchupSimulationUpsertArgs<ExtArgs>>): Prisma.Prisma__MatchupSimulationClient<runtime.Types.Result.GetResult<Prisma.$MatchupSimulationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends MatchupSimulationCountArgs>(args?: Prisma.Subset<T, MatchupSimulationCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MatchupSimulationCountAggregateOutputType> : number>;
    aggregate<T extends MatchupSimulationAggregateArgs>(args: Prisma.Subset<T, MatchupSimulationAggregateArgs>): Prisma.PrismaPromise<GetMatchupSimulationAggregateType<T>>;
    groupBy<T extends MatchupSimulationGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MatchupSimulationGroupByArgs['orderBy'];
    } : {
        orderBy?: MatchupSimulationGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MatchupSimulationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMatchupSimulationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: MatchupSimulationFieldRefs;
}
export interface Prisma__MatchupSimulationClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    league<T extends Prisma.MatchupSimulation$leagueArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MatchupSimulation$leagueArgs<ExtArgs>>): Prisma.Prisma__FantasyLeagueClient<runtime.Types.Result.GetResult<Prisma.$FantasyLeaguePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    team<T extends Prisma.MatchupSimulation$teamArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MatchupSimulation$teamArgs<ExtArgs>>): Prisma.Prisma__FantasyTeamClient<runtime.Types.Result.GetResult<Prisma.$FantasyTeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface MatchupSimulationFieldRefs {
    readonly id: Prisma.FieldRef<"MatchupSimulation", 'String'>;
    readonly leagueId: Prisma.FieldRef<"MatchupSimulation", 'String'>;
    readonly week: Prisma.FieldRef<"MatchupSimulation", 'Int'>;
    readonly teamId: Prisma.FieldRef<"MatchupSimulation", 'String'>;
    readonly winProbability: Prisma.FieldRef<"MatchupSimulation", 'Decimal'>;
    readonly categoryWinProbs: Prisma.FieldRef<"MatchupSimulation", 'Json'>;
    readonly createdAt: Prisma.FieldRef<"MatchupSimulation", 'DateTime'>;
}
export type MatchupSimulationFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MatchupSimulationSelect<ExtArgs> | null;
    omit?: Prisma.MatchupSimulationOmit<ExtArgs> | null;
    include?: Prisma.MatchupSimulationInclude<ExtArgs> | null;
    where: Prisma.MatchupSimulationWhereUniqueInput;
};
export type MatchupSimulationFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MatchupSimulationSelect<ExtArgs> | null;
    omit?: Prisma.MatchupSimulationOmit<ExtArgs> | null;
    include?: Prisma.MatchupSimulationInclude<ExtArgs> | null;
    where: Prisma.MatchupSimulationWhereUniqueInput;
};
export type MatchupSimulationFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MatchupSimulationSelect<ExtArgs> | null;
    omit?: Prisma.MatchupSimulationOmit<ExtArgs> | null;
    include?: Prisma.MatchupSimulationInclude<ExtArgs> | null;
    where?: Prisma.MatchupSimulationWhereInput;
    orderBy?: Prisma.MatchupSimulationOrderByWithRelationInput | Prisma.MatchupSimulationOrderByWithRelationInput[];
    cursor?: Prisma.MatchupSimulationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MatchupSimulationScalarFieldEnum | Prisma.MatchupSimulationScalarFieldEnum[];
};
export type MatchupSimulationFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MatchupSimulationSelect<ExtArgs> | null;
    omit?: Prisma.MatchupSimulationOmit<ExtArgs> | null;
    include?: Prisma.MatchupSimulationInclude<ExtArgs> | null;
    where?: Prisma.MatchupSimulationWhereInput;
    orderBy?: Prisma.MatchupSimulationOrderByWithRelationInput | Prisma.MatchupSimulationOrderByWithRelationInput[];
    cursor?: Prisma.MatchupSimulationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MatchupSimulationScalarFieldEnum | Prisma.MatchupSimulationScalarFieldEnum[];
};
export type MatchupSimulationFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MatchupSimulationSelect<ExtArgs> | null;
    omit?: Prisma.MatchupSimulationOmit<ExtArgs> | null;
    include?: Prisma.MatchupSimulationInclude<ExtArgs> | null;
    where?: Prisma.MatchupSimulationWhereInput;
    orderBy?: Prisma.MatchupSimulationOrderByWithRelationInput | Prisma.MatchupSimulationOrderByWithRelationInput[];
    cursor?: Prisma.MatchupSimulationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MatchupSimulationScalarFieldEnum | Prisma.MatchupSimulationScalarFieldEnum[];
};
export type MatchupSimulationCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MatchupSimulationSelect<ExtArgs> | null;
    omit?: Prisma.MatchupSimulationOmit<ExtArgs> | null;
    include?: Prisma.MatchupSimulationInclude<ExtArgs> | null;
    data?: Prisma.XOR<Prisma.MatchupSimulationCreateInput, Prisma.MatchupSimulationUncheckedCreateInput>;
};
export type MatchupSimulationCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.MatchupSimulationCreateManyInput | Prisma.MatchupSimulationCreateManyInput[];
    skipDuplicates?: boolean;
};
export type MatchupSimulationCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MatchupSimulationSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MatchupSimulationOmit<ExtArgs> | null;
    data: Prisma.MatchupSimulationCreateManyInput | Prisma.MatchupSimulationCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.MatchupSimulationIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type MatchupSimulationUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MatchupSimulationSelect<ExtArgs> | null;
    omit?: Prisma.MatchupSimulationOmit<ExtArgs> | null;
    include?: Prisma.MatchupSimulationInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MatchupSimulationUpdateInput, Prisma.MatchupSimulationUncheckedUpdateInput>;
    where: Prisma.MatchupSimulationWhereUniqueInput;
};
export type MatchupSimulationUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.MatchupSimulationUpdateManyMutationInput, Prisma.MatchupSimulationUncheckedUpdateManyInput>;
    where?: Prisma.MatchupSimulationWhereInput;
    limit?: number;
};
export type MatchupSimulationUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MatchupSimulationSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MatchupSimulationOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MatchupSimulationUpdateManyMutationInput, Prisma.MatchupSimulationUncheckedUpdateManyInput>;
    where?: Prisma.MatchupSimulationWhereInput;
    limit?: number;
    include?: Prisma.MatchupSimulationIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type MatchupSimulationUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MatchupSimulationSelect<ExtArgs> | null;
    omit?: Prisma.MatchupSimulationOmit<ExtArgs> | null;
    include?: Prisma.MatchupSimulationInclude<ExtArgs> | null;
    where: Prisma.MatchupSimulationWhereUniqueInput;
    create: Prisma.XOR<Prisma.MatchupSimulationCreateInput, Prisma.MatchupSimulationUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.MatchupSimulationUpdateInput, Prisma.MatchupSimulationUncheckedUpdateInput>;
};
export type MatchupSimulationDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MatchupSimulationSelect<ExtArgs> | null;
    omit?: Prisma.MatchupSimulationOmit<ExtArgs> | null;
    include?: Prisma.MatchupSimulationInclude<ExtArgs> | null;
    where: Prisma.MatchupSimulationWhereUniqueInput;
};
export type MatchupSimulationDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MatchupSimulationWhereInput;
    limit?: number;
};
export type MatchupSimulation$leagueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyLeagueSelect<ExtArgs> | null;
    omit?: Prisma.FantasyLeagueOmit<ExtArgs> | null;
    include?: Prisma.FantasyLeagueInclude<ExtArgs> | null;
    where?: Prisma.FantasyLeagueWhereInput;
};
export type MatchupSimulation$teamArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTeamSelect<ExtArgs> | null;
    omit?: Prisma.FantasyTeamOmit<ExtArgs> | null;
    include?: Prisma.FantasyTeamInclude<ExtArgs> | null;
    where?: Prisma.FantasyTeamWhereInput;
};
export type MatchupSimulationDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MatchupSimulationSelect<ExtArgs> | null;
    omit?: Prisma.MatchupSimulationOmit<ExtArgs> | null;
    include?: Prisma.MatchupSimulationInclude<ExtArgs> | null;
};
export {};
