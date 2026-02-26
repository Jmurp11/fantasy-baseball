import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type FantasyDraftResultModel = runtime.Types.Result.DefaultSelection<Prisma.$FantasyDraftResultPayload>;
export type AggregateFantasyDraftResult = {
    _count: FantasyDraftResultCountAggregateOutputType | null;
    _avg: FantasyDraftResultAvgAggregateOutputType | null;
    _sum: FantasyDraftResultSumAggregateOutputType | null;
    _min: FantasyDraftResultMinAggregateOutputType | null;
    _max: FantasyDraftResultMaxAggregateOutputType | null;
};
export type FantasyDraftResultAvgAggregateOutputType = {
    round: number | null;
    pick: number | null;
    overallPick: number | null;
    playerId: number | null;
};
export type FantasyDraftResultSumAggregateOutputType = {
    round: number | null;
    pick: number | null;
    overallPick: number | null;
    playerId: number | null;
};
export type FantasyDraftResultMinAggregateOutputType = {
    id: string | null;
    leagueId: string | null;
    round: number | null;
    pick: number | null;
    overallPick: number | null;
    teamId: string | null;
    playerId: number | null;
};
export type FantasyDraftResultMaxAggregateOutputType = {
    id: string | null;
    leagueId: string | null;
    round: number | null;
    pick: number | null;
    overallPick: number | null;
    teamId: string | null;
    playerId: number | null;
};
export type FantasyDraftResultCountAggregateOutputType = {
    id: number;
    leagueId: number;
    round: number;
    pick: number;
    overallPick: number;
    teamId: number;
    playerId: number;
    _all: number;
};
export type FantasyDraftResultAvgAggregateInputType = {
    round?: true;
    pick?: true;
    overallPick?: true;
    playerId?: true;
};
export type FantasyDraftResultSumAggregateInputType = {
    round?: true;
    pick?: true;
    overallPick?: true;
    playerId?: true;
};
export type FantasyDraftResultMinAggregateInputType = {
    id?: true;
    leagueId?: true;
    round?: true;
    pick?: true;
    overallPick?: true;
    teamId?: true;
    playerId?: true;
};
export type FantasyDraftResultMaxAggregateInputType = {
    id?: true;
    leagueId?: true;
    round?: true;
    pick?: true;
    overallPick?: true;
    teamId?: true;
    playerId?: true;
};
export type FantasyDraftResultCountAggregateInputType = {
    id?: true;
    leagueId?: true;
    round?: true;
    pick?: true;
    overallPick?: true;
    teamId?: true;
    playerId?: true;
    _all?: true;
};
export type FantasyDraftResultAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyDraftResultWhereInput;
    orderBy?: Prisma.FantasyDraftResultOrderByWithRelationInput | Prisma.FantasyDraftResultOrderByWithRelationInput[];
    cursor?: Prisma.FantasyDraftResultWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | FantasyDraftResultCountAggregateInputType;
    _avg?: FantasyDraftResultAvgAggregateInputType;
    _sum?: FantasyDraftResultSumAggregateInputType;
    _min?: FantasyDraftResultMinAggregateInputType;
    _max?: FantasyDraftResultMaxAggregateInputType;
};
export type GetFantasyDraftResultAggregateType<T extends FantasyDraftResultAggregateArgs> = {
    [P in keyof T & keyof AggregateFantasyDraftResult]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateFantasyDraftResult[P]> : Prisma.GetScalarType<T[P], AggregateFantasyDraftResult[P]>;
};
export type FantasyDraftResultGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyDraftResultWhereInput;
    orderBy?: Prisma.FantasyDraftResultOrderByWithAggregationInput | Prisma.FantasyDraftResultOrderByWithAggregationInput[];
    by: Prisma.FantasyDraftResultScalarFieldEnum[] | Prisma.FantasyDraftResultScalarFieldEnum;
    having?: Prisma.FantasyDraftResultScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: FantasyDraftResultCountAggregateInputType | true;
    _avg?: FantasyDraftResultAvgAggregateInputType;
    _sum?: FantasyDraftResultSumAggregateInputType;
    _min?: FantasyDraftResultMinAggregateInputType;
    _max?: FantasyDraftResultMaxAggregateInputType;
};
export type FantasyDraftResultGroupByOutputType = {
    id: string;
    leagueId: string | null;
    round: number | null;
    pick: number | null;
    overallPick: number | null;
    teamId: string | null;
    playerId: number | null;
    _count: FantasyDraftResultCountAggregateOutputType | null;
    _avg: FantasyDraftResultAvgAggregateOutputType | null;
    _sum: FantasyDraftResultSumAggregateOutputType | null;
    _min: FantasyDraftResultMinAggregateOutputType | null;
    _max: FantasyDraftResultMaxAggregateOutputType | null;
};
type GetFantasyDraftResultGroupByPayload<T extends FantasyDraftResultGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<FantasyDraftResultGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof FantasyDraftResultGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], FantasyDraftResultGroupByOutputType[P]> : Prisma.GetScalarType<T[P], FantasyDraftResultGroupByOutputType[P]>;
}>>;
export type FantasyDraftResultWhereInput = {
    AND?: Prisma.FantasyDraftResultWhereInput | Prisma.FantasyDraftResultWhereInput[];
    OR?: Prisma.FantasyDraftResultWhereInput[];
    NOT?: Prisma.FantasyDraftResultWhereInput | Prisma.FantasyDraftResultWhereInput[];
    id?: Prisma.UuidFilter<"FantasyDraftResult"> | string;
    leagueId?: Prisma.UuidNullableFilter<"FantasyDraftResult"> | string | null;
    round?: Prisma.IntNullableFilter<"FantasyDraftResult"> | number | null;
    pick?: Prisma.IntNullableFilter<"FantasyDraftResult"> | number | null;
    overallPick?: Prisma.IntNullableFilter<"FantasyDraftResult"> | number | null;
    teamId?: Prisma.UuidNullableFilter<"FantasyDraftResult"> | string | null;
    playerId?: Prisma.IntNullableFilter<"FantasyDraftResult"> | number | null;
    league?: Prisma.XOR<Prisma.FantasyLeagueNullableScalarRelationFilter, Prisma.FantasyLeagueWhereInput> | null;
    team?: Prisma.XOR<Prisma.FantasyTeamNullableScalarRelationFilter, Prisma.FantasyTeamWhereInput> | null;
    player?: Prisma.XOR<Prisma.MlbPlayerNullableScalarRelationFilter, Prisma.MlbPlayerWhereInput> | null;
};
export type FantasyDraftResultOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrderInput | Prisma.SortOrder;
    round?: Prisma.SortOrderInput | Prisma.SortOrder;
    pick?: Prisma.SortOrderInput | Prisma.SortOrder;
    overallPick?: Prisma.SortOrderInput | Prisma.SortOrder;
    teamId?: Prisma.SortOrderInput | Prisma.SortOrder;
    playerId?: Prisma.SortOrderInput | Prisma.SortOrder;
    league?: Prisma.FantasyLeagueOrderByWithRelationInput;
    team?: Prisma.FantasyTeamOrderByWithRelationInput;
    player?: Prisma.MlbPlayerOrderByWithRelationInput;
};
export type FantasyDraftResultWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.FantasyDraftResultWhereInput | Prisma.FantasyDraftResultWhereInput[];
    OR?: Prisma.FantasyDraftResultWhereInput[];
    NOT?: Prisma.FantasyDraftResultWhereInput | Prisma.FantasyDraftResultWhereInput[];
    leagueId?: Prisma.UuidNullableFilter<"FantasyDraftResult"> | string | null;
    round?: Prisma.IntNullableFilter<"FantasyDraftResult"> | number | null;
    pick?: Prisma.IntNullableFilter<"FantasyDraftResult"> | number | null;
    overallPick?: Prisma.IntNullableFilter<"FantasyDraftResult"> | number | null;
    teamId?: Prisma.UuidNullableFilter<"FantasyDraftResult"> | string | null;
    playerId?: Prisma.IntNullableFilter<"FantasyDraftResult"> | number | null;
    league?: Prisma.XOR<Prisma.FantasyLeagueNullableScalarRelationFilter, Prisma.FantasyLeagueWhereInput> | null;
    team?: Prisma.XOR<Prisma.FantasyTeamNullableScalarRelationFilter, Prisma.FantasyTeamWhereInput> | null;
    player?: Prisma.XOR<Prisma.MlbPlayerNullableScalarRelationFilter, Prisma.MlbPlayerWhereInput> | null;
}, "id">;
export type FantasyDraftResultOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrderInput | Prisma.SortOrder;
    round?: Prisma.SortOrderInput | Prisma.SortOrder;
    pick?: Prisma.SortOrderInput | Prisma.SortOrder;
    overallPick?: Prisma.SortOrderInput | Prisma.SortOrder;
    teamId?: Prisma.SortOrderInput | Prisma.SortOrder;
    playerId?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.FantasyDraftResultCountOrderByAggregateInput;
    _avg?: Prisma.FantasyDraftResultAvgOrderByAggregateInput;
    _max?: Prisma.FantasyDraftResultMaxOrderByAggregateInput;
    _min?: Prisma.FantasyDraftResultMinOrderByAggregateInput;
    _sum?: Prisma.FantasyDraftResultSumOrderByAggregateInput;
};
export type FantasyDraftResultScalarWhereWithAggregatesInput = {
    AND?: Prisma.FantasyDraftResultScalarWhereWithAggregatesInput | Prisma.FantasyDraftResultScalarWhereWithAggregatesInput[];
    OR?: Prisma.FantasyDraftResultScalarWhereWithAggregatesInput[];
    NOT?: Prisma.FantasyDraftResultScalarWhereWithAggregatesInput | Prisma.FantasyDraftResultScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"FantasyDraftResult"> | string;
    leagueId?: Prisma.UuidNullableWithAggregatesFilter<"FantasyDraftResult"> | string | null;
    round?: Prisma.IntNullableWithAggregatesFilter<"FantasyDraftResult"> | number | null;
    pick?: Prisma.IntNullableWithAggregatesFilter<"FantasyDraftResult"> | number | null;
    overallPick?: Prisma.IntNullableWithAggregatesFilter<"FantasyDraftResult"> | number | null;
    teamId?: Prisma.UuidNullableWithAggregatesFilter<"FantasyDraftResult"> | string | null;
    playerId?: Prisma.IntNullableWithAggregatesFilter<"FantasyDraftResult"> | number | null;
};
export type FantasyDraftResultCreateInput = {
    id?: string;
    round?: number | null;
    pick?: number | null;
    overallPick?: number | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutDraftResultsInput;
    team?: Prisma.FantasyTeamCreateNestedOneWithoutDraftResultsInput;
    player?: Prisma.MlbPlayerCreateNestedOneWithoutDraftResultsInput;
};
export type FantasyDraftResultUncheckedCreateInput = {
    id?: string;
    leagueId?: string | null;
    round?: number | null;
    pick?: number | null;
    overallPick?: number | null;
    teamId?: string | null;
    playerId?: number | null;
};
export type FantasyDraftResultUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    round?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    pick?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    overallPick?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutDraftResultsNestedInput;
    team?: Prisma.FantasyTeamUpdateOneWithoutDraftResultsNestedInput;
    player?: Prisma.MlbPlayerUpdateOneWithoutDraftResultsNestedInput;
};
export type FantasyDraftResultUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    round?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    pick?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    overallPick?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    playerId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type FantasyDraftResultCreateManyInput = {
    id?: string;
    leagueId?: string | null;
    round?: number | null;
    pick?: number | null;
    overallPick?: number | null;
    teamId?: string | null;
    playerId?: number | null;
};
export type FantasyDraftResultUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    round?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    pick?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    overallPick?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type FantasyDraftResultUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    round?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    pick?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    overallPick?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    playerId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type FantasyDraftResultListRelationFilter = {
    every?: Prisma.FantasyDraftResultWhereInput;
    some?: Prisma.FantasyDraftResultWhereInput;
    none?: Prisma.FantasyDraftResultWhereInput;
};
export type FantasyDraftResultOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type FantasyDraftResultCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrder;
    round?: Prisma.SortOrder;
    pick?: Prisma.SortOrder;
    overallPick?: Prisma.SortOrder;
    teamId?: Prisma.SortOrder;
    playerId?: Prisma.SortOrder;
};
export type FantasyDraftResultAvgOrderByAggregateInput = {
    round?: Prisma.SortOrder;
    pick?: Prisma.SortOrder;
    overallPick?: Prisma.SortOrder;
    playerId?: Prisma.SortOrder;
};
export type FantasyDraftResultMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrder;
    round?: Prisma.SortOrder;
    pick?: Prisma.SortOrder;
    overallPick?: Prisma.SortOrder;
    teamId?: Prisma.SortOrder;
    playerId?: Prisma.SortOrder;
};
export type FantasyDraftResultMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrder;
    round?: Prisma.SortOrder;
    pick?: Prisma.SortOrder;
    overallPick?: Prisma.SortOrder;
    teamId?: Prisma.SortOrder;
    playerId?: Prisma.SortOrder;
};
export type FantasyDraftResultSumOrderByAggregateInput = {
    round?: Prisma.SortOrder;
    pick?: Prisma.SortOrder;
    overallPick?: Prisma.SortOrder;
    playerId?: Prisma.SortOrder;
};
export type FantasyDraftResultCreateNestedManyWithoutPlayerInput = {
    create?: Prisma.XOR<Prisma.FantasyDraftResultCreateWithoutPlayerInput, Prisma.FantasyDraftResultUncheckedCreateWithoutPlayerInput> | Prisma.FantasyDraftResultCreateWithoutPlayerInput[] | Prisma.FantasyDraftResultUncheckedCreateWithoutPlayerInput[];
    connectOrCreate?: Prisma.FantasyDraftResultCreateOrConnectWithoutPlayerInput | Prisma.FantasyDraftResultCreateOrConnectWithoutPlayerInput[];
    createMany?: Prisma.FantasyDraftResultCreateManyPlayerInputEnvelope;
    connect?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
};
export type FantasyDraftResultUncheckedCreateNestedManyWithoutPlayerInput = {
    create?: Prisma.XOR<Prisma.FantasyDraftResultCreateWithoutPlayerInput, Prisma.FantasyDraftResultUncheckedCreateWithoutPlayerInput> | Prisma.FantasyDraftResultCreateWithoutPlayerInput[] | Prisma.FantasyDraftResultUncheckedCreateWithoutPlayerInput[];
    connectOrCreate?: Prisma.FantasyDraftResultCreateOrConnectWithoutPlayerInput | Prisma.FantasyDraftResultCreateOrConnectWithoutPlayerInput[];
    createMany?: Prisma.FantasyDraftResultCreateManyPlayerInputEnvelope;
    connect?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
};
export type FantasyDraftResultUpdateManyWithoutPlayerNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyDraftResultCreateWithoutPlayerInput, Prisma.FantasyDraftResultUncheckedCreateWithoutPlayerInput> | Prisma.FantasyDraftResultCreateWithoutPlayerInput[] | Prisma.FantasyDraftResultUncheckedCreateWithoutPlayerInput[];
    connectOrCreate?: Prisma.FantasyDraftResultCreateOrConnectWithoutPlayerInput | Prisma.FantasyDraftResultCreateOrConnectWithoutPlayerInput[];
    upsert?: Prisma.FantasyDraftResultUpsertWithWhereUniqueWithoutPlayerInput | Prisma.FantasyDraftResultUpsertWithWhereUniqueWithoutPlayerInput[];
    createMany?: Prisma.FantasyDraftResultCreateManyPlayerInputEnvelope;
    set?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
    disconnect?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
    delete?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
    connect?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
    update?: Prisma.FantasyDraftResultUpdateWithWhereUniqueWithoutPlayerInput | Prisma.FantasyDraftResultUpdateWithWhereUniqueWithoutPlayerInput[];
    updateMany?: Prisma.FantasyDraftResultUpdateManyWithWhereWithoutPlayerInput | Prisma.FantasyDraftResultUpdateManyWithWhereWithoutPlayerInput[];
    deleteMany?: Prisma.FantasyDraftResultScalarWhereInput | Prisma.FantasyDraftResultScalarWhereInput[];
};
export type FantasyDraftResultUncheckedUpdateManyWithoutPlayerNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyDraftResultCreateWithoutPlayerInput, Prisma.FantasyDraftResultUncheckedCreateWithoutPlayerInput> | Prisma.FantasyDraftResultCreateWithoutPlayerInput[] | Prisma.FantasyDraftResultUncheckedCreateWithoutPlayerInput[];
    connectOrCreate?: Prisma.FantasyDraftResultCreateOrConnectWithoutPlayerInput | Prisma.FantasyDraftResultCreateOrConnectWithoutPlayerInput[];
    upsert?: Prisma.FantasyDraftResultUpsertWithWhereUniqueWithoutPlayerInput | Prisma.FantasyDraftResultUpsertWithWhereUniqueWithoutPlayerInput[];
    createMany?: Prisma.FantasyDraftResultCreateManyPlayerInputEnvelope;
    set?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
    disconnect?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
    delete?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
    connect?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
    update?: Prisma.FantasyDraftResultUpdateWithWhereUniqueWithoutPlayerInput | Prisma.FantasyDraftResultUpdateWithWhereUniqueWithoutPlayerInput[];
    updateMany?: Prisma.FantasyDraftResultUpdateManyWithWhereWithoutPlayerInput | Prisma.FantasyDraftResultUpdateManyWithWhereWithoutPlayerInput[];
    deleteMany?: Prisma.FantasyDraftResultScalarWhereInput | Prisma.FantasyDraftResultScalarWhereInput[];
};
export type FantasyDraftResultCreateNestedManyWithoutLeagueInput = {
    create?: Prisma.XOR<Prisma.FantasyDraftResultCreateWithoutLeagueInput, Prisma.FantasyDraftResultUncheckedCreateWithoutLeagueInput> | Prisma.FantasyDraftResultCreateWithoutLeagueInput[] | Prisma.FantasyDraftResultUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.FantasyDraftResultCreateOrConnectWithoutLeagueInput | Prisma.FantasyDraftResultCreateOrConnectWithoutLeagueInput[];
    createMany?: Prisma.FantasyDraftResultCreateManyLeagueInputEnvelope;
    connect?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
};
export type FantasyDraftResultUncheckedCreateNestedManyWithoutLeagueInput = {
    create?: Prisma.XOR<Prisma.FantasyDraftResultCreateWithoutLeagueInput, Prisma.FantasyDraftResultUncheckedCreateWithoutLeagueInput> | Prisma.FantasyDraftResultCreateWithoutLeagueInput[] | Prisma.FantasyDraftResultUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.FantasyDraftResultCreateOrConnectWithoutLeagueInput | Prisma.FantasyDraftResultCreateOrConnectWithoutLeagueInput[];
    createMany?: Prisma.FantasyDraftResultCreateManyLeagueInputEnvelope;
    connect?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
};
export type FantasyDraftResultUpdateManyWithoutLeagueNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyDraftResultCreateWithoutLeagueInput, Prisma.FantasyDraftResultUncheckedCreateWithoutLeagueInput> | Prisma.FantasyDraftResultCreateWithoutLeagueInput[] | Prisma.FantasyDraftResultUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.FantasyDraftResultCreateOrConnectWithoutLeagueInput | Prisma.FantasyDraftResultCreateOrConnectWithoutLeagueInput[];
    upsert?: Prisma.FantasyDraftResultUpsertWithWhereUniqueWithoutLeagueInput | Prisma.FantasyDraftResultUpsertWithWhereUniqueWithoutLeagueInput[];
    createMany?: Prisma.FantasyDraftResultCreateManyLeagueInputEnvelope;
    set?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
    disconnect?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
    delete?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
    connect?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
    update?: Prisma.FantasyDraftResultUpdateWithWhereUniqueWithoutLeagueInput | Prisma.FantasyDraftResultUpdateWithWhereUniqueWithoutLeagueInput[];
    updateMany?: Prisma.FantasyDraftResultUpdateManyWithWhereWithoutLeagueInput | Prisma.FantasyDraftResultUpdateManyWithWhereWithoutLeagueInput[];
    deleteMany?: Prisma.FantasyDraftResultScalarWhereInput | Prisma.FantasyDraftResultScalarWhereInput[];
};
export type FantasyDraftResultUncheckedUpdateManyWithoutLeagueNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyDraftResultCreateWithoutLeagueInput, Prisma.FantasyDraftResultUncheckedCreateWithoutLeagueInput> | Prisma.FantasyDraftResultCreateWithoutLeagueInput[] | Prisma.FantasyDraftResultUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.FantasyDraftResultCreateOrConnectWithoutLeagueInput | Prisma.FantasyDraftResultCreateOrConnectWithoutLeagueInput[];
    upsert?: Prisma.FantasyDraftResultUpsertWithWhereUniqueWithoutLeagueInput | Prisma.FantasyDraftResultUpsertWithWhereUniqueWithoutLeagueInput[];
    createMany?: Prisma.FantasyDraftResultCreateManyLeagueInputEnvelope;
    set?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
    disconnect?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
    delete?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
    connect?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
    update?: Prisma.FantasyDraftResultUpdateWithWhereUniqueWithoutLeagueInput | Prisma.FantasyDraftResultUpdateWithWhereUniqueWithoutLeagueInput[];
    updateMany?: Prisma.FantasyDraftResultUpdateManyWithWhereWithoutLeagueInput | Prisma.FantasyDraftResultUpdateManyWithWhereWithoutLeagueInput[];
    deleteMany?: Prisma.FantasyDraftResultScalarWhereInput | Prisma.FantasyDraftResultScalarWhereInput[];
};
export type FantasyDraftResultCreateNestedManyWithoutTeamInput = {
    create?: Prisma.XOR<Prisma.FantasyDraftResultCreateWithoutTeamInput, Prisma.FantasyDraftResultUncheckedCreateWithoutTeamInput> | Prisma.FantasyDraftResultCreateWithoutTeamInput[] | Prisma.FantasyDraftResultUncheckedCreateWithoutTeamInput[];
    connectOrCreate?: Prisma.FantasyDraftResultCreateOrConnectWithoutTeamInput | Prisma.FantasyDraftResultCreateOrConnectWithoutTeamInput[];
    createMany?: Prisma.FantasyDraftResultCreateManyTeamInputEnvelope;
    connect?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
};
export type FantasyDraftResultUncheckedCreateNestedManyWithoutTeamInput = {
    create?: Prisma.XOR<Prisma.FantasyDraftResultCreateWithoutTeamInput, Prisma.FantasyDraftResultUncheckedCreateWithoutTeamInput> | Prisma.FantasyDraftResultCreateWithoutTeamInput[] | Prisma.FantasyDraftResultUncheckedCreateWithoutTeamInput[];
    connectOrCreate?: Prisma.FantasyDraftResultCreateOrConnectWithoutTeamInput | Prisma.FantasyDraftResultCreateOrConnectWithoutTeamInput[];
    createMany?: Prisma.FantasyDraftResultCreateManyTeamInputEnvelope;
    connect?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
};
export type FantasyDraftResultUpdateManyWithoutTeamNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyDraftResultCreateWithoutTeamInput, Prisma.FantasyDraftResultUncheckedCreateWithoutTeamInput> | Prisma.FantasyDraftResultCreateWithoutTeamInput[] | Prisma.FantasyDraftResultUncheckedCreateWithoutTeamInput[];
    connectOrCreate?: Prisma.FantasyDraftResultCreateOrConnectWithoutTeamInput | Prisma.FantasyDraftResultCreateOrConnectWithoutTeamInput[];
    upsert?: Prisma.FantasyDraftResultUpsertWithWhereUniqueWithoutTeamInput | Prisma.FantasyDraftResultUpsertWithWhereUniqueWithoutTeamInput[];
    createMany?: Prisma.FantasyDraftResultCreateManyTeamInputEnvelope;
    set?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
    disconnect?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
    delete?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
    connect?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
    update?: Prisma.FantasyDraftResultUpdateWithWhereUniqueWithoutTeamInput | Prisma.FantasyDraftResultUpdateWithWhereUniqueWithoutTeamInput[];
    updateMany?: Prisma.FantasyDraftResultUpdateManyWithWhereWithoutTeamInput | Prisma.FantasyDraftResultUpdateManyWithWhereWithoutTeamInput[];
    deleteMany?: Prisma.FantasyDraftResultScalarWhereInput | Prisma.FantasyDraftResultScalarWhereInput[];
};
export type FantasyDraftResultUncheckedUpdateManyWithoutTeamNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyDraftResultCreateWithoutTeamInput, Prisma.FantasyDraftResultUncheckedCreateWithoutTeamInput> | Prisma.FantasyDraftResultCreateWithoutTeamInput[] | Prisma.FantasyDraftResultUncheckedCreateWithoutTeamInput[];
    connectOrCreate?: Prisma.FantasyDraftResultCreateOrConnectWithoutTeamInput | Prisma.FantasyDraftResultCreateOrConnectWithoutTeamInput[];
    upsert?: Prisma.FantasyDraftResultUpsertWithWhereUniqueWithoutTeamInput | Prisma.FantasyDraftResultUpsertWithWhereUniqueWithoutTeamInput[];
    createMany?: Prisma.FantasyDraftResultCreateManyTeamInputEnvelope;
    set?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
    disconnect?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
    delete?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
    connect?: Prisma.FantasyDraftResultWhereUniqueInput | Prisma.FantasyDraftResultWhereUniqueInput[];
    update?: Prisma.FantasyDraftResultUpdateWithWhereUniqueWithoutTeamInput | Prisma.FantasyDraftResultUpdateWithWhereUniqueWithoutTeamInput[];
    updateMany?: Prisma.FantasyDraftResultUpdateManyWithWhereWithoutTeamInput | Prisma.FantasyDraftResultUpdateManyWithWhereWithoutTeamInput[];
    deleteMany?: Prisma.FantasyDraftResultScalarWhereInput | Prisma.FantasyDraftResultScalarWhereInput[];
};
export type FantasyDraftResultCreateWithoutPlayerInput = {
    id?: string;
    round?: number | null;
    pick?: number | null;
    overallPick?: number | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutDraftResultsInput;
    team?: Prisma.FantasyTeamCreateNestedOneWithoutDraftResultsInput;
};
export type FantasyDraftResultUncheckedCreateWithoutPlayerInput = {
    id?: string;
    leagueId?: string | null;
    round?: number | null;
    pick?: number | null;
    overallPick?: number | null;
    teamId?: string | null;
};
export type FantasyDraftResultCreateOrConnectWithoutPlayerInput = {
    where: Prisma.FantasyDraftResultWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyDraftResultCreateWithoutPlayerInput, Prisma.FantasyDraftResultUncheckedCreateWithoutPlayerInput>;
};
export type FantasyDraftResultCreateManyPlayerInputEnvelope = {
    data: Prisma.FantasyDraftResultCreateManyPlayerInput | Prisma.FantasyDraftResultCreateManyPlayerInput[];
    skipDuplicates?: boolean;
};
export type FantasyDraftResultUpsertWithWhereUniqueWithoutPlayerInput = {
    where: Prisma.FantasyDraftResultWhereUniqueInput;
    update: Prisma.XOR<Prisma.FantasyDraftResultUpdateWithoutPlayerInput, Prisma.FantasyDraftResultUncheckedUpdateWithoutPlayerInput>;
    create: Prisma.XOR<Prisma.FantasyDraftResultCreateWithoutPlayerInput, Prisma.FantasyDraftResultUncheckedCreateWithoutPlayerInput>;
};
export type FantasyDraftResultUpdateWithWhereUniqueWithoutPlayerInput = {
    where: Prisma.FantasyDraftResultWhereUniqueInput;
    data: Prisma.XOR<Prisma.FantasyDraftResultUpdateWithoutPlayerInput, Prisma.FantasyDraftResultUncheckedUpdateWithoutPlayerInput>;
};
export type FantasyDraftResultUpdateManyWithWhereWithoutPlayerInput = {
    where: Prisma.FantasyDraftResultScalarWhereInput;
    data: Prisma.XOR<Prisma.FantasyDraftResultUpdateManyMutationInput, Prisma.FantasyDraftResultUncheckedUpdateManyWithoutPlayerInput>;
};
export type FantasyDraftResultScalarWhereInput = {
    AND?: Prisma.FantasyDraftResultScalarWhereInput | Prisma.FantasyDraftResultScalarWhereInput[];
    OR?: Prisma.FantasyDraftResultScalarWhereInput[];
    NOT?: Prisma.FantasyDraftResultScalarWhereInput | Prisma.FantasyDraftResultScalarWhereInput[];
    id?: Prisma.UuidFilter<"FantasyDraftResult"> | string;
    leagueId?: Prisma.UuidNullableFilter<"FantasyDraftResult"> | string | null;
    round?: Prisma.IntNullableFilter<"FantasyDraftResult"> | number | null;
    pick?: Prisma.IntNullableFilter<"FantasyDraftResult"> | number | null;
    overallPick?: Prisma.IntNullableFilter<"FantasyDraftResult"> | number | null;
    teamId?: Prisma.UuidNullableFilter<"FantasyDraftResult"> | string | null;
    playerId?: Prisma.IntNullableFilter<"FantasyDraftResult"> | number | null;
};
export type FantasyDraftResultCreateWithoutLeagueInput = {
    id?: string;
    round?: number | null;
    pick?: number | null;
    overallPick?: number | null;
    team?: Prisma.FantasyTeamCreateNestedOneWithoutDraftResultsInput;
    player?: Prisma.MlbPlayerCreateNestedOneWithoutDraftResultsInput;
};
export type FantasyDraftResultUncheckedCreateWithoutLeagueInput = {
    id?: string;
    round?: number | null;
    pick?: number | null;
    overallPick?: number | null;
    teamId?: string | null;
    playerId?: number | null;
};
export type FantasyDraftResultCreateOrConnectWithoutLeagueInput = {
    where: Prisma.FantasyDraftResultWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyDraftResultCreateWithoutLeagueInput, Prisma.FantasyDraftResultUncheckedCreateWithoutLeagueInput>;
};
export type FantasyDraftResultCreateManyLeagueInputEnvelope = {
    data: Prisma.FantasyDraftResultCreateManyLeagueInput | Prisma.FantasyDraftResultCreateManyLeagueInput[];
    skipDuplicates?: boolean;
};
export type FantasyDraftResultUpsertWithWhereUniqueWithoutLeagueInput = {
    where: Prisma.FantasyDraftResultWhereUniqueInput;
    update: Prisma.XOR<Prisma.FantasyDraftResultUpdateWithoutLeagueInput, Prisma.FantasyDraftResultUncheckedUpdateWithoutLeagueInput>;
    create: Prisma.XOR<Prisma.FantasyDraftResultCreateWithoutLeagueInput, Prisma.FantasyDraftResultUncheckedCreateWithoutLeagueInput>;
};
export type FantasyDraftResultUpdateWithWhereUniqueWithoutLeagueInput = {
    where: Prisma.FantasyDraftResultWhereUniqueInput;
    data: Prisma.XOR<Prisma.FantasyDraftResultUpdateWithoutLeagueInput, Prisma.FantasyDraftResultUncheckedUpdateWithoutLeagueInput>;
};
export type FantasyDraftResultUpdateManyWithWhereWithoutLeagueInput = {
    where: Prisma.FantasyDraftResultScalarWhereInput;
    data: Prisma.XOR<Prisma.FantasyDraftResultUpdateManyMutationInput, Prisma.FantasyDraftResultUncheckedUpdateManyWithoutLeagueInput>;
};
export type FantasyDraftResultCreateWithoutTeamInput = {
    id?: string;
    round?: number | null;
    pick?: number | null;
    overallPick?: number | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutDraftResultsInput;
    player?: Prisma.MlbPlayerCreateNestedOneWithoutDraftResultsInput;
};
export type FantasyDraftResultUncheckedCreateWithoutTeamInput = {
    id?: string;
    leagueId?: string | null;
    round?: number | null;
    pick?: number | null;
    overallPick?: number | null;
    playerId?: number | null;
};
export type FantasyDraftResultCreateOrConnectWithoutTeamInput = {
    where: Prisma.FantasyDraftResultWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyDraftResultCreateWithoutTeamInput, Prisma.FantasyDraftResultUncheckedCreateWithoutTeamInput>;
};
export type FantasyDraftResultCreateManyTeamInputEnvelope = {
    data: Prisma.FantasyDraftResultCreateManyTeamInput | Prisma.FantasyDraftResultCreateManyTeamInput[];
    skipDuplicates?: boolean;
};
export type FantasyDraftResultUpsertWithWhereUniqueWithoutTeamInput = {
    where: Prisma.FantasyDraftResultWhereUniqueInput;
    update: Prisma.XOR<Prisma.FantasyDraftResultUpdateWithoutTeamInput, Prisma.FantasyDraftResultUncheckedUpdateWithoutTeamInput>;
    create: Prisma.XOR<Prisma.FantasyDraftResultCreateWithoutTeamInput, Prisma.FantasyDraftResultUncheckedCreateWithoutTeamInput>;
};
export type FantasyDraftResultUpdateWithWhereUniqueWithoutTeamInput = {
    where: Prisma.FantasyDraftResultWhereUniqueInput;
    data: Prisma.XOR<Prisma.FantasyDraftResultUpdateWithoutTeamInput, Prisma.FantasyDraftResultUncheckedUpdateWithoutTeamInput>;
};
export type FantasyDraftResultUpdateManyWithWhereWithoutTeamInput = {
    where: Prisma.FantasyDraftResultScalarWhereInput;
    data: Prisma.XOR<Prisma.FantasyDraftResultUpdateManyMutationInput, Prisma.FantasyDraftResultUncheckedUpdateManyWithoutTeamInput>;
};
export type FantasyDraftResultCreateManyPlayerInput = {
    id?: string;
    leagueId?: string | null;
    round?: number | null;
    pick?: number | null;
    overallPick?: number | null;
    teamId?: string | null;
};
export type FantasyDraftResultUpdateWithoutPlayerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    round?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    pick?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    overallPick?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutDraftResultsNestedInput;
    team?: Prisma.FantasyTeamUpdateOneWithoutDraftResultsNestedInput;
};
export type FantasyDraftResultUncheckedUpdateWithoutPlayerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    round?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    pick?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    overallPick?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type FantasyDraftResultUncheckedUpdateManyWithoutPlayerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    round?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    pick?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    overallPick?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type FantasyDraftResultCreateManyLeagueInput = {
    id?: string;
    round?: number | null;
    pick?: number | null;
    overallPick?: number | null;
    teamId?: string | null;
    playerId?: number | null;
};
export type FantasyDraftResultUpdateWithoutLeagueInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    round?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    pick?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    overallPick?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    team?: Prisma.FantasyTeamUpdateOneWithoutDraftResultsNestedInput;
    player?: Prisma.MlbPlayerUpdateOneWithoutDraftResultsNestedInput;
};
export type FantasyDraftResultUncheckedUpdateWithoutLeagueInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    round?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    pick?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    overallPick?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    playerId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type FantasyDraftResultUncheckedUpdateManyWithoutLeagueInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    round?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    pick?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    overallPick?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    playerId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type FantasyDraftResultCreateManyTeamInput = {
    id?: string;
    leagueId?: string | null;
    round?: number | null;
    pick?: number | null;
    overallPick?: number | null;
    playerId?: number | null;
};
export type FantasyDraftResultUpdateWithoutTeamInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    round?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    pick?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    overallPick?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutDraftResultsNestedInput;
    player?: Prisma.MlbPlayerUpdateOneWithoutDraftResultsNestedInput;
};
export type FantasyDraftResultUncheckedUpdateWithoutTeamInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    round?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    pick?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    overallPick?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playerId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type FantasyDraftResultUncheckedUpdateManyWithoutTeamInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    round?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    pick?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    overallPick?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playerId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type FantasyDraftResultSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    leagueId?: boolean;
    round?: boolean;
    pick?: boolean;
    overallPick?: boolean;
    teamId?: boolean;
    playerId?: boolean;
    league?: boolean | Prisma.FantasyDraftResult$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.FantasyDraftResult$teamArgs<ExtArgs>;
    player?: boolean | Prisma.FantasyDraftResult$playerArgs<ExtArgs>;
}, ExtArgs["result"]["fantasyDraftResult"]>;
export type FantasyDraftResultSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    leagueId?: boolean;
    round?: boolean;
    pick?: boolean;
    overallPick?: boolean;
    teamId?: boolean;
    playerId?: boolean;
    league?: boolean | Prisma.FantasyDraftResult$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.FantasyDraftResult$teamArgs<ExtArgs>;
    player?: boolean | Prisma.FantasyDraftResult$playerArgs<ExtArgs>;
}, ExtArgs["result"]["fantasyDraftResult"]>;
export type FantasyDraftResultSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    leagueId?: boolean;
    round?: boolean;
    pick?: boolean;
    overallPick?: boolean;
    teamId?: boolean;
    playerId?: boolean;
    league?: boolean | Prisma.FantasyDraftResult$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.FantasyDraftResult$teamArgs<ExtArgs>;
    player?: boolean | Prisma.FantasyDraftResult$playerArgs<ExtArgs>;
}, ExtArgs["result"]["fantasyDraftResult"]>;
export type FantasyDraftResultSelectScalar = {
    id?: boolean;
    leagueId?: boolean;
    round?: boolean;
    pick?: boolean;
    overallPick?: boolean;
    teamId?: boolean;
    playerId?: boolean;
};
export type FantasyDraftResultOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "leagueId" | "round" | "pick" | "overallPick" | "teamId" | "playerId", ExtArgs["result"]["fantasyDraftResult"]>;
export type FantasyDraftResultInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    league?: boolean | Prisma.FantasyDraftResult$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.FantasyDraftResult$teamArgs<ExtArgs>;
    player?: boolean | Prisma.FantasyDraftResult$playerArgs<ExtArgs>;
};
export type FantasyDraftResultIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    league?: boolean | Prisma.FantasyDraftResult$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.FantasyDraftResult$teamArgs<ExtArgs>;
    player?: boolean | Prisma.FantasyDraftResult$playerArgs<ExtArgs>;
};
export type FantasyDraftResultIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    league?: boolean | Prisma.FantasyDraftResult$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.FantasyDraftResult$teamArgs<ExtArgs>;
    player?: boolean | Prisma.FantasyDraftResult$playerArgs<ExtArgs>;
};
export type $FantasyDraftResultPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "FantasyDraftResult";
    objects: {
        league: Prisma.$FantasyLeaguePayload<ExtArgs> | null;
        team: Prisma.$FantasyTeamPayload<ExtArgs> | null;
        player: Prisma.$MlbPlayerPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        leagueId: string | null;
        round: number | null;
        pick: number | null;
        overallPick: number | null;
        teamId: string | null;
        playerId: number | null;
    }, ExtArgs["result"]["fantasyDraftResult"]>;
    composites: {};
};
export type FantasyDraftResultGetPayload<S extends boolean | null | undefined | FantasyDraftResultDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$FantasyDraftResultPayload, S>;
export type FantasyDraftResultCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<FantasyDraftResultFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: FantasyDraftResultCountAggregateInputType | true;
};
export interface FantasyDraftResultDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['FantasyDraftResult'];
        meta: {
            name: 'FantasyDraftResult';
        };
    };
    findUnique<T extends FantasyDraftResultFindUniqueArgs>(args: Prisma.SelectSubset<T, FantasyDraftResultFindUniqueArgs<ExtArgs>>): Prisma.Prisma__FantasyDraftResultClient<runtime.Types.Result.GetResult<Prisma.$FantasyDraftResultPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends FantasyDraftResultFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, FantasyDraftResultFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__FantasyDraftResultClient<runtime.Types.Result.GetResult<Prisma.$FantasyDraftResultPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends FantasyDraftResultFindFirstArgs>(args?: Prisma.SelectSubset<T, FantasyDraftResultFindFirstArgs<ExtArgs>>): Prisma.Prisma__FantasyDraftResultClient<runtime.Types.Result.GetResult<Prisma.$FantasyDraftResultPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends FantasyDraftResultFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, FantasyDraftResultFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__FantasyDraftResultClient<runtime.Types.Result.GetResult<Prisma.$FantasyDraftResultPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends FantasyDraftResultFindManyArgs>(args?: Prisma.SelectSubset<T, FantasyDraftResultFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyDraftResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends FantasyDraftResultCreateArgs>(args: Prisma.SelectSubset<T, FantasyDraftResultCreateArgs<ExtArgs>>): Prisma.Prisma__FantasyDraftResultClient<runtime.Types.Result.GetResult<Prisma.$FantasyDraftResultPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends FantasyDraftResultCreateManyArgs>(args?: Prisma.SelectSubset<T, FantasyDraftResultCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends FantasyDraftResultCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, FantasyDraftResultCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyDraftResultPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends FantasyDraftResultDeleteArgs>(args: Prisma.SelectSubset<T, FantasyDraftResultDeleteArgs<ExtArgs>>): Prisma.Prisma__FantasyDraftResultClient<runtime.Types.Result.GetResult<Prisma.$FantasyDraftResultPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends FantasyDraftResultUpdateArgs>(args: Prisma.SelectSubset<T, FantasyDraftResultUpdateArgs<ExtArgs>>): Prisma.Prisma__FantasyDraftResultClient<runtime.Types.Result.GetResult<Prisma.$FantasyDraftResultPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends FantasyDraftResultDeleteManyArgs>(args?: Prisma.SelectSubset<T, FantasyDraftResultDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends FantasyDraftResultUpdateManyArgs>(args: Prisma.SelectSubset<T, FantasyDraftResultUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends FantasyDraftResultUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, FantasyDraftResultUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyDraftResultPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends FantasyDraftResultUpsertArgs>(args: Prisma.SelectSubset<T, FantasyDraftResultUpsertArgs<ExtArgs>>): Prisma.Prisma__FantasyDraftResultClient<runtime.Types.Result.GetResult<Prisma.$FantasyDraftResultPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends FantasyDraftResultCountArgs>(args?: Prisma.Subset<T, FantasyDraftResultCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], FantasyDraftResultCountAggregateOutputType> : number>;
    aggregate<T extends FantasyDraftResultAggregateArgs>(args: Prisma.Subset<T, FantasyDraftResultAggregateArgs>): Prisma.PrismaPromise<GetFantasyDraftResultAggregateType<T>>;
    groupBy<T extends FantasyDraftResultGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: FantasyDraftResultGroupByArgs['orderBy'];
    } : {
        orderBy?: FantasyDraftResultGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, FantasyDraftResultGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFantasyDraftResultGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: FantasyDraftResultFieldRefs;
}
export interface Prisma__FantasyDraftResultClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    league<T extends Prisma.FantasyDraftResult$leagueArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyDraftResult$leagueArgs<ExtArgs>>): Prisma.Prisma__FantasyLeagueClient<runtime.Types.Result.GetResult<Prisma.$FantasyLeaguePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    team<T extends Prisma.FantasyDraftResult$teamArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyDraftResult$teamArgs<ExtArgs>>): Prisma.Prisma__FantasyTeamClient<runtime.Types.Result.GetResult<Prisma.$FantasyTeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    player<T extends Prisma.FantasyDraftResult$playerArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyDraftResult$playerArgs<ExtArgs>>): Prisma.Prisma__MlbPlayerClient<runtime.Types.Result.GetResult<Prisma.$MlbPlayerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface FantasyDraftResultFieldRefs {
    readonly id: Prisma.FieldRef<"FantasyDraftResult", 'String'>;
    readonly leagueId: Prisma.FieldRef<"FantasyDraftResult", 'String'>;
    readonly round: Prisma.FieldRef<"FantasyDraftResult", 'Int'>;
    readonly pick: Prisma.FieldRef<"FantasyDraftResult", 'Int'>;
    readonly overallPick: Prisma.FieldRef<"FantasyDraftResult", 'Int'>;
    readonly teamId: Prisma.FieldRef<"FantasyDraftResult", 'String'>;
    readonly playerId: Prisma.FieldRef<"FantasyDraftResult", 'Int'>;
}
export type FantasyDraftResultFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyDraftResultSelect<ExtArgs> | null;
    omit?: Prisma.FantasyDraftResultOmit<ExtArgs> | null;
    include?: Prisma.FantasyDraftResultInclude<ExtArgs> | null;
    where: Prisma.FantasyDraftResultWhereUniqueInput;
};
export type FantasyDraftResultFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyDraftResultSelect<ExtArgs> | null;
    omit?: Prisma.FantasyDraftResultOmit<ExtArgs> | null;
    include?: Prisma.FantasyDraftResultInclude<ExtArgs> | null;
    where: Prisma.FantasyDraftResultWhereUniqueInput;
};
export type FantasyDraftResultFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyDraftResultSelect<ExtArgs> | null;
    omit?: Prisma.FantasyDraftResultOmit<ExtArgs> | null;
    include?: Prisma.FantasyDraftResultInclude<ExtArgs> | null;
    where?: Prisma.FantasyDraftResultWhereInput;
    orderBy?: Prisma.FantasyDraftResultOrderByWithRelationInput | Prisma.FantasyDraftResultOrderByWithRelationInput[];
    cursor?: Prisma.FantasyDraftResultWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FantasyDraftResultScalarFieldEnum | Prisma.FantasyDraftResultScalarFieldEnum[];
};
export type FantasyDraftResultFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyDraftResultSelect<ExtArgs> | null;
    omit?: Prisma.FantasyDraftResultOmit<ExtArgs> | null;
    include?: Prisma.FantasyDraftResultInclude<ExtArgs> | null;
    where?: Prisma.FantasyDraftResultWhereInput;
    orderBy?: Prisma.FantasyDraftResultOrderByWithRelationInput | Prisma.FantasyDraftResultOrderByWithRelationInput[];
    cursor?: Prisma.FantasyDraftResultWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FantasyDraftResultScalarFieldEnum | Prisma.FantasyDraftResultScalarFieldEnum[];
};
export type FantasyDraftResultFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyDraftResultSelect<ExtArgs> | null;
    omit?: Prisma.FantasyDraftResultOmit<ExtArgs> | null;
    include?: Prisma.FantasyDraftResultInclude<ExtArgs> | null;
    where?: Prisma.FantasyDraftResultWhereInput;
    orderBy?: Prisma.FantasyDraftResultOrderByWithRelationInput | Prisma.FantasyDraftResultOrderByWithRelationInput[];
    cursor?: Prisma.FantasyDraftResultWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FantasyDraftResultScalarFieldEnum | Prisma.FantasyDraftResultScalarFieldEnum[];
};
export type FantasyDraftResultCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyDraftResultSelect<ExtArgs> | null;
    omit?: Prisma.FantasyDraftResultOmit<ExtArgs> | null;
    include?: Prisma.FantasyDraftResultInclude<ExtArgs> | null;
    data?: Prisma.XOR<Prisma.FantasyDraftResultCreateInput, Prisma.FantasyDraftResultUncheckedCreateInput>;
};
export type FantasyDraftResultCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.FantasyDraftResultCreateManyInput | Prisma.FantasyDraftResultCreateManyInput[];
    skipDuplicates?: boolean;
};
export type FantasyDraftResultCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyDraftResultSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FantasyDraftResultOmit<ExtArgs> | null;
    data: Prisma.FantasyDraftResultCreateManyInput | Prisma.FantasyDraftResultCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.FantasyDraftResultIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type FantasyDraftResultUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyDraftResultSelect<ExtArgs> | null;
    omit?: Prisma.FantasyDraftResultOmit<ExtArgs> | null;
    include?: Prisma.FantasyDraftResultInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FantasyDraftResultUpdateInput, Prisma.FantasyDraftResultUncheckedUpdateInput>;
    where: Prisma.FantasyDraftResultWhereUniqueInput;
};
export type FantasyDraftResultUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.FantasyDraftResultUpdateManyMutationInput, Prisma.FantasyDraftResultUncheckedUpdateManyInput>;
    where?: Prisma.FantasyDraftResultWhereInput;
    limit?: number;
};
export type FantasyDraftResultUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyDraftResultSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FantasyDraftResultOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FantasyDraftResultUpdateManyMutationInput, Prisma.FantasyDraftResultUncheckedUpdateManyInput>;
    where?: Prisma.FantasyDraftResultWhereInput;
    limit?: number;
    include?: Prisma.FantasyDraftResultIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type FantasyDraftResultUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyDraftResultSelect<ExtArgs> | null;
    omit?: Prisma.FantasyDraftResultOmit<ExtArgs> | null;
    include?: Prisma.FantasyDraftResultInclude<ExtArgs> | null;
    where: Prisma.FantasyDraftResultWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyDraftResultCreateInput, Prisma.FantasyDraftResultUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.FantasyDraftResultUpdateInput, Prisma.FantasyDraftResultUncheckedUpdateInput>;
};
export type FantasyDraftResultDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyDraftResultSelect<ExtArgs> | null;
    omit?: Prisma.FantasyDraftResultOmit<ExtArgs> | null;
    include?: Prisma.FantasyDraftResultInclude<ExtArgs> | null;
    where: Prisma.FantasyDraftResultWhereUniqueInput;
};
export type FantasyDraftResultDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyDraftResultWhereInput;
    limit?: number;
};
export type FantasyDraftResult$leagueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyLeagueSelect<ExtArgs> | null;
    omit?: Prisma.FantasyLeagueOmit<ExtArgs> | null;
    include?: Prisma.FantasyLeagueInclude<ExtArgs> | null;
    where?: Prisma.FantasyLeagueWhereInput;
};
export type FantasyDraftResult$teamArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTeamSelect<ExtArgs> | null;
    omit?: Prisma.FantasyTeamOmit<ExtArgs> | null;
    include?: Prisma.FantasyTeamInclude<ExtArgs> | null;
    where?: Prisma.FantasyTeamWhereInput;
};
export type FantasyDraftResult$playerArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbPlayerSelect<ExtArgs> | null;
    omit?: Prisma.MlbPlayerOmit<ExtArgs> | null;
    include?: Prisma.MlbPlayerInclude<ExtArgs> | null;
    where?: Prisma.MlbPlayerWhereInput;
};
export type FantasyDraftResultDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyDraftResultSelect<ExtArgs> | null;
    omit?: Prisma.FantasyDraftResultOmit<ExtArgs> | null;
    include?: Prisma.FantasyDraftResultInclude<ExtArgs> | null;
};
export {};
