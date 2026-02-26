import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type KeeperAssignmentModel = runtime.Types.Result.DefaultSelection<Prisma.$KeeperAssignmentPayload>;
export type AggregateKeeperAssignment = {
    _count: KeeperAssignmentCountAggregateOutputType | null;
    _avg: KeeperAssignmentAvgAggregateOutputType | null;
    _sum: KeeperAssignmentSumAggregateOutputType | null;
    _min: KeeperAssignmentMinAggregateOutputType | null;
    _max: KeeperAssignmentMaxAggregateOutputType | null;
};
export type KeeperAssignmentAvgAggregateOutputType = {
    playerId: number | null;
    season: number | null;
};
export type KeeperAssignmentSumAggregateOutputType = {
    playerId: number | null;
    season: number | null;
};
export type KeeperAssignmentMinAggregateOutputType = {
    id: string | null;
    leagueId: string | null;
    teamId: string | null;
    playerId: number | null;
    keeperType: string | null;
    season: number | null;
};
export type KeeperAssignmentMaxAggregateOutputType = {
    id: string | null;
    leagueId: string | null;
    teamId: string | null;
    playerId: number | null;
    keeperType: string | null;
    season: number | null;
};
export type KeeperAssignmentCountAggregateOutputType = {
    id: number;
    leagueId: number;
    teamId: number;
    playerId: number;
    keeperType: number;
    season: number;
    _all: number;
};
export type KeeperAssignmentAvgAggregateInputType = {
    playerId?: true;
    season?: true;
};
export type KeeperAssignmentSumAggregateInputType = {
    playerId?: true;
    season?: true;
};
export type KeeperAssignmentMinAggregateInputType = {
    id?: true;
    leagueId?: true;
    teamId?: true;
    playerId?: true;
    keeperType?: true;
    season?: true;
};
export type KeeperAssignmentMaxAggregateInputType = {
    id?: true;
    leagueId?: true;
    teamId?: true;
    playerId?: true;
    keeperType?: true;
    season?: true;
};
export type KeeperAssignmentCountAggregateInputType = {
    id?: true;
    leagueId?: true;
    teamId?: true;
    playerId?: true;
    keeperType?: true;
    season?: true;
    _all?: true;
};
export type KeeperAssignmentAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.KeeperAssignmentWhereInput;
    orderBy?: Prisma.KeeperAssignmentOrderByWithRelationInput | Prisma.KeeperAssignmentOrderByWithRelationInput[];
    cursor?: Prisma.KeeperAssignmentWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | KeeperAssignmentCountAggregateInputType;
    _avg?: KeeperAssignmentAvgAggregateInputType;
    _sum?: KeeperAssignmentSumAggregateInputType;
    _min?: KeeperAssignmentMinAggregateInputType;
    _max?: KeeperAssignmentMaxAggregateInputType;
};
export type GetKeeperAssignmentAggregateType<T extends KeeperAssignmentAggregateArgs> = {
    [P in keyof T & keyof AggregateKeeperAssignment]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateKeeperAssignment[P]> : Prisma.GetScalarType<T[P], AggregateKeeperAssignment[P]>;
};
export type KeeperAssignmentGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.KeeperAssignmentWhereInput;
    orderBy?: Prisma.KeeperAssignmentOrderByWithAggregationInput | Prisma.KeeperAssignmentOrderByWithAggregationInput[];
    by: Prisma.KeeperAssignmentScalarFieldEnum[] | Prisma.KeeperAssignmentScalarFieldEnum;
    having?: Prisma.KeeperAssignmentScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: KeeperAssignmentCountAggregateInputType | true;
    _avg?: KeeperAssignmentAvgAggregateInputType;
    _sum?: KeeperAssignmentSumAggregateInputType;
    _min?: KeeperAssignmentMinAggregateInputType;
    _max?: KeeperAssignmentMaxAggregateInputType;
};
export type KeeperAssignmentGroupByOutputType = {
    id: string;
    leagueId: string | null;
    teamId: string | null;
    playerId: number | null;
    keeperType: string | null;
    season: number | null;
    _count: KeeperAssignmentCountAggregateOutputType | null;
    _avg: KeeperAssignmentAvgAggregateOutputType | null;
    _sum: KeeperAssignmentSumAggregateOutputType | null;
    _min: KeeperAssignmentMinAggregateOutputType | null;
    _max: KeeperAssignmentMaxAggregateOutputType | null;
};
type GetKeeperAssignmentGroupByPayload<T extends KeeperAssignmentGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<KeeperAssignmentGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof KeeperAssignmentGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], KeeperAssignmentGroupByOutputType[P]> : Prisma.GetScalarType<T[P], KeeperAssignmentGroupByOutputType[P]>;
}>>;
export type KeeperAssignmentWhereInput = {
    AND?: Prisma.KeeperAssignmentWhereInput | Prisma.KeeperAssignmentWhereInput[];
    OR?: Prisma.KeeperAssignmentWhereInput[];
    NOT?: Prisma.KeeperAssignmentWhereInput | Prisma.KeeperAssignmentWhereInput[];
    id?: Prisma.UuidFilter<"KeeperAssignment"> | string;
    leagueId?: Prisma.UuidNullableFilter<"KeeperAssignment"> | string | null;
    teamId?: Prisma.UuidNullableFilter<"KeeperAssignment"> | string | null;
    playerId?: Prisma.IntNullableFilter<"KeeperAssignment"> | number | null;
    keeperType?: Prisma.StringNullableFilter<"KeeperAssignment"> | string | null;
    season?: Prisma.IntNullableFilter<"KeeperAssignment"> | number | null;
    league?: Prisma.XOR<Prisma.FantasyLeagueNullableScalarRelationFilter, Prisma.FantasyLeagueWhereInput> | null;
    team?: Prisma.XOR<Prisma.FantasyTeamNullableScalarRelationFilter, Prisma.FantasyTeamWhereInput> | null;
    player?: Prisma.XOR<Prisma.MlbPlayerNullableScalarRelationFilter, Prisma.MlbPlayerWhereInput> | null;
};
export type KeeperAssignmentOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrderInput | Prisma.SortOrder;
    teamId?: Prisma.SortOrderInput | Prisma.SortOrder;
    playerId?: Prisma.SortOrderInput | Prisma.SortOrder;
    keeperType?: Prisma.SortOrderInput | Prisma.SortOrder;
    season?: Prisma.SortOrderInput | Prisma.SortOrder;
    league?: Prisma.FantasyLeagueOrderByWithRelationInput;
    team?: Prisma.FantasyTeamOrderByWithRelationInput;
    player?: Prisma.MlbPlayerOrderByWithRelationInput;
};
export type KeeperAssignmentWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.KeeperAssignmentWhereInput | Prisma.KeeperAssignmentWhereInput[];
    OR?: Prisma.KeeperAssignmentWhereInput[];
    NOT?: Prisma.KeeperAssignmentWhereInput | Prisma.KeeperAssignmentWhereInput[];
    leagueId?: Prisma.UuidNullableFilter<"KeeperAssignment"> | string | null;
    teamId?: Prisma.UuidNullableFilter<"KeeperAssignment"> | string | null;
    playerId?: Prisma.IntNullableFilter<"KeeperAssignment"> | number | null;
    keeperType?: Prisma.StringNullableFilter<"KeeperAssignment"> | string | null;
    season?: Prisma.IntNullableFilter<"KeeperAssignment"> | number | null;
    league?: Prisma.XOR<Prisma.FantasyLeagueNullableScalarRelationFilter, Prisma.FantasyLeagueWhereInput> | null;
    team?: Prisma.XOR<Prisma.FantasyTeamNullableScalarRelationFilter, Prisma.FantasyTeamWhereInput> | null;
    player?: Prisma.XOR<Prisma.MlbPlayerNullableScalarRelationFilter, Prisma.MlbPlayerWhereInput> | null;
}, "id">;
export type KeeperAssignmentOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrderInput | Prisma.SortOrder;
    teamId?: Prisma.SortOrderInput | Prisma.SortOrder;
    playerId?: Prisma.SortOrderInput | Prisma.SortOrder;
    keeperType?: Prisma.SortOrderInput | Prisma.SortOrder;
    season?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.KeeperAssignmentCountOrderByAggregateInput;
    _avg?: Prisma.KeeperAssignmentAvgOrderByAggregateInput;
    _max?: Prisma.KeeperAssignmentMaxOrderByAggregateInput;
    _min?: Prisma.KeeperAssignmentMinOrderByAggregateInput;
    _sum?: Prisma.KeeperAssignmentSumOrderByAggregateInput;
};
export type KeeperAssignmentScalarWhereWithAggregatesInput = {
    AND?: Prisma.KeeperAssignmentScalarWhereWithAggregatesInput | Prisma.KeeperAssignmentScalarWhereWithAggregatesInput[];
    OR?: Prisma.KeeperAssignmentScalarWhereWithAggregatesInput[];
    NOT?: Prisma.KeeperAssignmentScalarWhereWithAggregatesInput | Prisma.KeeperAssignmentScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"KeeperAssignment"> | string;
    leagueId?: Prisma.UuidNullableWithAggregatesFilter<"KeeperAssignment"> | string | null;
    teamId?: Prisma.UuidNullableWithAggregatesFilter<"KeeperAssignment"> | string | null;
    playerId?: Prisma.IntNullableWithAggregatesFilter<"KeeperAssignment"> | number | null;
    keeperType?: Prisma.StringNullableWithAggregatesFilter<"KeeperAssignment"> | string | null;
    season?: Prisma.IntNullableWithAggregatesFilter<"KeeperAssignment"> | number | null;
};
export type KeeperAssignmentCreateInput = {
    id?: string;
    keeperType?: string | null;
    season?: number | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutKeeperAssignmentsInput;
    team?: Prisma.FantasyTeamCreateNestedOneWithoutKeeperAssignmentsInput;
    player?: Prisma.MlbPlayerCreateNestedOneWithoutKeeperAssignmentsInput;
};
export type KeeperAssignmentUncheckedCreateInput = {
    id?: string;
    leagueId?: string | null;
    teamId?: string | null;
    playerId?: number | null;
    keeperType?: string | null;
    season?: number | null;
};
export type KeeperAssignmentUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    keeperType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutKeeperAssignmentsNestedInput;
    team?: Prisma.FantasyTeamUpdateOneWithoutKeeperAssignmentsNestedInput;
    player?: Prisma.MlbPlayerUpdateOneWithoutKeeperAssignmentsNestedInput;
};
export type KeeperAssignmentUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    playerId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    keeperType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type KeeperAssignmentCreateManyInput = {
    id?: string;
    leagueId?: string | null;
    teamId?: string | null;
    playerId?: number | null;
    keeperType?: string | null;
    season?: number | null;
};
export type KeeperAssignmentUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    keeperType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type KeeperAssignmentUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    playerId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    keeperType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type KeeperAssignmentListRelationFilter = {
    every?: Prisma.KeeperAssignmentWhereInput;
    some?: Prisma.KeeperAssignmentWhereInput;
    none?: Prisma.KeeperAssignmentWhereInput;
};
export type KeeperAssignmentOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type KeeperAssignmentCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrder;
    teamId?: Prisma.SortOrder;
    playerId?: Prisma.SortOrder;
    keeperType?: Prisma.SortOrder;
    season?: Prisma.SortOrder;
};
export type KeeperAssignmentAvgOrderByAggregateInput = {
    playerId?: Prisma.SortOrder;
    season?: Prisma.SortOrder;
};
export type KeeperAssignmentMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrder;
    teamId?: Prisma.SortOrder;
    playerId?: Prisma.SortOrder;
    keeperType?: Prisma.SortOrder;
    season?: Prisma.SortOrder;
};
export type KeeperAssignmentMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrder;
    teamId?: Prisma.SortOrder;
    playerId?: Prisma.SortOrder;
    keeperType?: Prisma.SortOrder;
    season?: Prisma.SortOrder;
};
export type KeeperAssignmentSumOrderByAggregateInput = {
    playerId?: Prisma.SortOrder;
    season?: Prisma.SortOrder;
};
export type KeeperAssignmentCreateNestedManyWithoutPlayerInput = {
    create?: Prisma.XOR<Prisma.KeeperAssignmentCreateWithoutPlayerInput, Prisma.KeeperAssignmentUncheckedCreateWithoutPlayerInput> | Prisma.KeeperAssignmentCreateWithoutPlayerInput[] | Prisma.KeeperAssignmentUncheckedCreateWithoutPlayerInput[];
    connectOrCreate?: Prisma.KeeperAssignmentCreateOrConnectWithoutPlayerInput | Prisma.KeeperAssignmentCreateOrConnectWithoutPlayerInput[];
    createMany?: Prisma.KeeperAssignmentCreateManyPlayerInputEnvelope;
    connect?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
};
export type KeeperAssignmentUncheckedCreateNestedManyWithoutPlayerInput = {
    create?: Prisma.XOR<Prisma.KeeperAssignmentCreateWithoutPlayerInput, Prisma.KeeperAssignmentUncheckedCreateWithoutPlayerInput> | Prisma.KeeperAssignmentCreateWithoutPlayerInput[] | Prisma.KeeperAssignmentUncheckedCreateWithoutPlayerInput[];
    connectOrCreate?: Prisma.KeeperAssignmentCreateOrConnectWithoutPlayerInput | Prisma.KeeperAssignmentCreateOrConnectWithoutPlayerInput[];
    createMany?: Prisma.KeeperAssignmentCreateManyPlayerInputEnvelope;
    connect?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
};
export type KeeperAssignmentUpdateManyWithoutPlayerNestedInput = {
    create?: Prisma.XOR<Prisma.KeeperAssignmentCreateWithoutPlayerInput, Prisma.KeeperAssignmentUncheckedCreateWithoutPlayerInput> | Prisma.KeeperAssignmentCreateWithoutPlayerInput[] | Prisma.KeeperAssignmentUncheckedCreateWithoutPlayerInput[];
    connectOrCreate?: Prisma.KeeperAssignmentCreateOrConnectWithoutPlayerInput | Prisma.KeeperAssignmentCreateOrConnectWithoutPlayerInput[];
    upsert?: Prisma.KeeperAssignmentUpsertWithWhereUniqueWithoutPlayerInput | Prisma.KeeperAssignmentUpsertWithWhereUniqueWithoutPlayerInput[];
    createMany?: Prisma.KeeperAssignmentCreateManyPlayerInputEnvelope;
    set?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
    disconnect?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
    delete?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
    connect?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
    update?: Prisma.KeeperAssignmentUpdateWithWhereUniqueWithoutPlayerInput | Prisma.KeeperAssignmentUpdateWithWhereUniqueWithoutPlayerInput[];
    updateMany?: Prisma.KeeperAssignmentUpdateManyWithWhereWithoutPlayerInput | Prisma.KeeperAssignmentUpdateManyWithWhereWithoutPlayerInput[];
    deleteMany?: Prisma.KeeperAssignmentScalarWhereInput | Prisma.KeeperAssignmentScalarWhereInput[];
};
export type KeeperAssignmentUncheckedUpdateManyWithoutPlayerNestedInput = {
    create?: Prisma.XOR<Prisma.KeeperAssignmentCreateWithoutPlayerInput, Prisma.KeeperAssignmentUncheckedCreateWithoutPlayerInput> | Prisma.KeeperAssignmentCreateWithoutPlayerInput[] | Prisma.KeeperAssignmentUncheckedCreateWithoutPlayerInput[];
    connectOrCreate?: Prisma.KeeperAssignmentCreateOrConnectWithoutPlayerInput | Prisma.KeeperAssignmentCreateOrConnectWithoutPlayerInput[];
    upsert?: Prisma.KeeperAssignmentUpsertWithWhereUniqueWithoutPlayerInput | Prisma.KeeperAssignmentUpsertWithWhereUniqueWithoutPlayerInput[];
    createMany?: Prisma.KeeperAssignmentCreateManyPlayerInputEnvelope;
    set?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
    disconnect?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
    delete?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
    connect?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
    update?: Prisma.KeeperAssignmentUpdateWithWhereUniqueWithoutPlayerInput | Prisma.KeeperAssignmentUpdateWithWhereUniqueWithoutPlayerInput[];
    updateMany?: Prisma.KeeperAssignmentUpdateManyWithWhereWithoutPlayerInput | Prisma.KeeperAssignmentUpdateManyWithWhereWithoutPlayerInput[];
    deleteMany?: Prisma.KeeperAssignmentScalarWhereInput | Prisma.KeeperAssignmentScalarWhereInput[];
};
export type KeeperAssignmentCreateNestedManyWithoutLeagueInput = {
    create?: Prisma.XOR<Prisma.KeeperAssignmentCreateWithoutLeagueInput, Prisma.KeeperAssignmentUncheckedCreateWithoutLeagueInput> | Prisma.KeeperAssignmentCreateWithoutLeagueInput[] | Prisma.KeeperAssignmentUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.KeeperAssignmentCreateOrConnectWithoutLeagueInput | Prisma.KeeperAssignmentCreateOrConnectWithoutLeagueInput[];
    createMany?: Prisma.KeeperAssignmentCreateManyLeagueInputEnvelope;
    connect?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
};
export type KeeperAssignmentUncheckedCreateNestedManyWithoutLeagueInput = {
    create?: Prisma.XOR<Prisma.KeeperAssignmentCreateWithoutLeagueInput, Prisma.KeeperAssignmentUncheckedCreateWithoutLeagueInput> | Prisma.KeeperAssignmentCreateWithoutLeagueInput[] | Prisma.KeeperAssignmentUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.KeeperAssignmentCreateOrConnectWithoutLeagueInput | Prisma.KeeperAssignmentCreateOrConnectWithoutLeagueInput[];
    createMany?: Prisma.KeeperAssignmentCreateManyLeagueInputEnvelope;
    connect?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
};
export type KeeperAssignmentUpdateManyWithoutLeagueNestedInput = {
    create?: Prisma.XOR<Prisma.KeeperAssignmentCreateWithoutLeagueInput, Prisma.KeeperAssignmentUncheckedCreateWithoutLeagueInput> | Prisma.KeeperAssignmentCreateWithoutLeagueInput[] | Prisma.KeeperAssignmentUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.KeeperAssignmentCreateOrConnectWithoutLeagueInput | Prisma.KeeperAssignmentCreateOrConnectWithoutLeagueInput[];
    upsert?: Prisma.KeeperAssignmentUpsertWithWhereUniqueWithoutLeagueInput | Prisma.KeeperAssignmentUpsertWithWhereUniqueWithoutLeagueInput[];
    createMany?: Prisma.KeeperAssignmentCreateManyLeagueInputEnvelope;
    set?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
    disconnect?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
    delete?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
    connect?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
    update?: Prisma.KeeperAssignmentUpdateWithWhereUniqueWithoutLeagueInput | Prisma.KeeperAssignmentUpdateWithWhereUniqueWithoutLeagueInput[];
    updateMany?: Prisma.KeeperAssignmentUpdateManyWithWhereWithoutLeagueInput | Prisma.KeeperAssignmentUpdateManyWithWhereWithoutLeagueInput[];
    deleteMany?: Prisma.KeeperAssignmentScalarWhereInput | Prisma.KeeperAssignmentScalarWhereInput[];
};
export type KeeperAssignmentUncheckedUpdateManyWithoutLeagueNestedInput = {
    create?: Prisma.XOR<Prisma.KeeperAssignmentCreateWithoutLeagueInput, Prisma.KeeperAssignmentUncheckedCreateWithoutLeagueInput> | Prisma.KeeperAssignmentCreateWithoutLeagueInput[] | Prisma.KeeperAssignmentUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.KeeperAssignmentCreateOrConnectWithoutLeagueInput | Prisma.KeeperAssignmentCreateOrConnectWithoutLeagueInput[];
    upsert?: Prisma.KeeperAssignmentUpsertWithWhereUniqueWithoutLeagueInput | Prisma.KeeperAssignmentUpsertWithWhereUniqueWithoutLeagueInput[];
    createMany?: Prisma.KeeperAssignmentCreateManyLeagueInputEnvelope;
    set?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
    disconnect?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
    delete?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
    connect?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
    update?: Prisma.KeeperAssignmentUpdateWithWhereUniqueWithoutLeagueInput | Prisma.KeeperAssignmentUpdateWithWhereUniqueWithoutLeagueInput[];
    updateMany?: Prisma.KeeperAssignmentUpdateManyWithWhereWithoutLeagueInput | Prisma.KeeperAssignmentUpdateManyWithWhereWithoutLeagueInput[];
    deleteMany?: Prisma.KeeperAssignmentScalarWhereInput | Prisma.KeeperAssignmentScalarWhereInput[];
};
export type KeeperAssignmentCreateNestedManyWithoutTeamInput = {
    create?: Prisma.XOR<Prisma.KeeperAssignmentCreateWithoutTeamInput, Prisma.KeeperAssignmentUncheckedCreateWithoutTeamInput> | Prisma.KeeperAssignmentCreateWithoutTeamInput[] | Prisma.KeeperAssignmentUncheckedCreateWithoutTeamInput[];
    connectOrCreate?: Prisma.KeeperAssignmentCreateOrConnectWithoutTeamInput | Prisma.KeeperAssignmentCreateOrConnectWithoutTeamInput[];
    createMany?: Prisma.KeeperAssignmentCreateManyTeamInputEnvelope;
    connect?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
};
export type KeeperAssignmentUncheckedCreateNestedManyWithoutTeamInput = {
    create?: Prisma.XOR<Prisma.KeeperAssignmentCreateWithoutTeamInput, Prisma.KeeperAssignmentUncheckedCreateWithoutTeamInput> | Prisma.KeeperAssignmentCreateWithoutTeamInput[] | Prisma.KeeperAssignmentUncheckedCreateWithoutTeamInput[];
    connectOrCreate?: Prisma.KeeperAssignmentCreateOrConnectWithoutTeamInput | Prisma.KeeperAssignmentCreateOrConnectWithoutTeamInput[];
    createMany?: Prisma.KeeperAssignmentCreateManyTeamInputEnvelope;
    connect?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
};
export type KeeperAssignmentUpdateManyWithoutTeamNestedInput = {
    create?: Prisma.XOR<Prisma.KeeperAssignmentCreateWithoutTeamInput, Prisma.KeeperAssignmentUncheckedCreateWithoutTeamInput> | Prisma.KeeperAssignmentCreateWithoutTeamInput[] | Prisma.KeeperAssignmentUncheckedCreateWithoutTeamInput[];
    connectOrCreate?: Prisma.KeeperAssignmentCreateOrConnectWithoutTeamInput | Prisma.KeeperAssignmentCreateOrConnectWithoutTeamInput[];
    upsert?: Prisma.KeeperAssignmentUpsertWithWhereUniqueWithoutTeamInput | Prisma.KeeperAssignmentUpsertWithWhereUniqueWithoutTeamInput[];
    createMany?: Prisma.KeeperAssignmentCreateManyTeamInputEnvelope;
    set?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
    disconnect?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
    delete?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
    connect?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
    update?: Prisma.KeeperAssignmentUpdateWithWhereUniqueWithoutTeamInput | Prisma.KeeperAssignmentUpdateWithWhereUniqueWithoutTeamInput[];
    updateMany?: Prisma.KeeperAssignmentUpdateManyWithWhereWithoutTeamInput | Prisma.KeeperAssignmentUpdateManyWithWhereWithoutTeamInput[];
    deleteMany?: Prisma.KeeperAssignmentScalarWhereInput | Prisma.KeeperAssignmentScalarWhereInput[];
};
export type KeeperAssignmentUncheckedUpdateManyWithoutTeamNestedInput = {
    create?: Prisma.XOR<Prisma.KeeperAssignmentCreateWithoutTeamInput, Prisma.KeeperAssignmentUncheckedCreateWithoutTeamInput> | Prisma.KeeperAssignmentCreateWithoutTeamInput[] | Prisma.KeeperAssignmentUncheckedCreateWithoutTeamInput[];
    connectOrCreate?: Prisma.KeeperAssignmentCreateOrConnectWithoutTeamInput | Prisma.KeeperAssignmentCreateOrConnectWithoutTeamInput[];
    upsert?: Prisma.KeeperAssignmentUpsertWithWhereUniqueWithoutTeamInput | Prisma.KeeperAssignmentUpsertWithWhereUniqueWithoutTeamInput[];
    createMany?: Prisma.KeeperAssignmentCreateManyTeamInputEnvelope;
    set?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
    disconnect?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
    delete?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
    connect?: Prisma.KeeperAssignmentWhereUniqueInput | Prisma.KeeperAssignmentWhereUniqueInput[];
    update?: Prisma.KeeperAssignmentUpdateWithWhereUniqueWithoutTeamInput | Prisma.KeeperAssignmentUpdateWithWhereUniqueWithoutTeamInput[];
    updateMany?: Prisma.KeeperAssignmentUpdateManyWithWhereWithoutTeamInput | Prisma.KeeperAssignmentUpdateManyWithWhereWithoutTeamInput[];
    deleteMany?: Prisma.KeeperAssignmentScalarWhereInput | Prisma.KeeperAssignmentScalarWhereInput[];
};
export type KeeperAssignmentCreateWithoutPlayerInput = {
    id?: string;
    keeperType?: string | null;
    season?: number | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutKeeperAssignmentsInput;
    team?: Prisma.FantasyTeamCreateNestedOneWithoutKeeperAssignmentsInput;
};
export type KeeperAssignmentUncheckedCreateWithoutPlayerInput = {
    id?: string;
    leagueId?: string | null;
    teamId?: string | null;
    keeperType?: string | null;
    season?: number | null;
};
export type KeeperAssignmentCreateOrConnectWithoutPlayerInput = {
    where: Prisma.KeeperAssignmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.KeeperAssignmentCreateWithoutPlayerInput, Prisma.KeeperAssignmentUncheckedCreateWithoutPlayerInput>;
};
export type KeeperAssignmentCreateManyPlayerInputEnvelope = {
    data: Prisma.KeeperAssignmentCreateManyPlayerInput | Prisma.KeeperAssignmentCreateManyPlayerInput[];
    skipDuplicates?: boolean;
};
export type KeeperAssignmentUpsertWithWhereUniqueWithoutPlayerInput = {
    where: Prisma.KeeperAssignmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.KeeperAssignmentUpdateWithoutPlayerInput, Prisma.KeeperAssignmentUncheckedUpdateWithoutPlayerInput>;
    create: Prisma.XOR<Prisma.KeeperAssignmentCreateWithoutPlayerInput, Prisma.KeeperAssignmentUncheckedCreateWithoutPlayerInput>;
};
export type KeeperAssignmentUpdateWithWhereUniqueWithoutPlayerInput = {
    where: Prisma.KeeperAssignmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.KeeperAssignmentUpdateWithoutPlayerInput, Prisma.KeeperAssignmentUncheckedUpdateWithoutPlayerInput>;
};
export type KeeperAssignmentUpdateManyWithWhereWithoutPlayerInput = {
    where: Prisma.KeeperAssignmentScalarWhereInput;
    data: Prisma.XOR<Prisma.KeeperAssignmentUpdateManyMutationInput, Prisma.KeeperAssignmentUncheckedUpdateManyWithoutPlayerInput>;
};
export type KeeperAssignmentScalarWhereInput = {
    AND?: Prisma.KeeperAssignmentScalarWhereInput | Prisma.KeeperAssignmentScalarWhereInput[];
    OR?: Prisma.KeeperAssignmentScalarWhereInput[];
    NOT?: Prisma.KeeperAssignmentScalarWhereInput | Prisma.KeeperAssignmentScalarWhereInput[];
    id?: Prisma.UuidFilter<"KeeperAssignment"> | string;
    leagueId?: Prisma.UuidNullableFilter<"KeeperAssignment"> | string | null;
    teamId?: Prisma.UuidNullableFilter<"KeeperAssignment"> | string | null;
    playerId?: Prisma.IntNullableFilter<"KeeperAssignment"> | number | null;
    keeperType?: Prisma.StringNullableFilter<"KeeperAssignment"> | string | null;
    season?: Prisma.IntNullableFilter<"KeeperAssignment"> | number | null;
};
export type KeeperAssignmentCreateWithoutLeagueInput = {
    id?: string;
    keeperType?: string | null;
    season?: number | null;
    team?: Prisma.FantasyTeamCreateNestedOneWithoutKeeperAssignmentsInput;
    player?: Prisma.MlbPlayerCreateNestedOneWithoutKeeperAssignmentsInput;
};
export type KeeperAssignmentUncheckedCreateWithoutLeagueInput = {
    id?: string;
    teamId?: string | null;
    playerId?: number | null;
    keeperType?: string | null;
    season?: number | null;
};
export type KeeperAssignmentCreateOrConnectWithoutLeagueInput = {
    where: Prisma.KeeperAssignmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.KeeperAssignmentCreateWithoutLeagueInput, Prisma.KeeperAssignmentUncheckedCreateWithoutLeagueInput>;
};
export type KeeperAssignmentCreateManyLeagueInputEnvelope = {
    data: Prisma.KeeperAssignmentCreateManyLeagueInput | Prisma.KeeperAssignmentCreateManyLeagueInput[];
    skipDuplicates?: boolean;
};
export type KeeperAssignmentUpsertWithWhereUniqueWithoutLeagueInput = {
    where: Prisma.KeeperAssignmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.KeeperAssignmentUpdateWithoutLeagueInput, Prisma.KeeperAssignmentUncheckedUpdateWithoutLeagueInput>;
    create: Prisma.XOR<Prisma.KeeperAssignmentCreateWithoutLeagueInput, Prisma.KeeperAssignmentUncheckedCreateWithoutLeagueInput>;
};
export type KeeperAssignmentUpdateWithWhereUniqueWithoutLeagueInput = {
    where: Prisma.KeeperAssignmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.KeeperAssignmentUpdateWithoutLeagueInput, Prisma.KeeperAssignmentUncheckedUpdateWithoutLeagueInput>;
};
export type KeeperAssignmentUpdateManyWithWhereWithoutLeagueInput = {
    where: Prisma.KeeperAssignmentScalarWhereInput;
    data: Prisma.XOR<Prisma.KeeperAssignmentUpdateManyMutationInput, Prisma.KeeperAssignmentUncheckedUpdateManyWithoutLeagueInput>;
};
export type KeeperAssignmentCreateWithoutTeamInput = {
    id?: string;
    keeperType?: string | null;
    season?: number | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutKeeperAssignmentsInput;
    player?: Prisma.MlbPlayerCreateNestedOneWithoutKeeperAssignmentsInput;
};
export type KeeperAssignmentUncheckedCreateWithoutTeamInput = {
    id?: string;
    leagueId?: string | null;
    playerId?: number | null;
    keeperType?: string | null;
    season?: number | null;
};
export type KeeperAssignmentCreateOrConnectWithoutTeamInput = {
    where: Prisma.KeeperAssignmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.KeeperAssignmentCreateWithoutTeamInput, Prisma.KeeperAssignmentUncheckedCreateWithoutTeamInput>;
};
export type KeeperAssignmentCreateManyTeamInputEnvelope = {
    data: Prisma.KeeperAssignmentCreateManyTeamInput | Prisma.KeeperAssignmentCreateManyTeamInput[];
    skipDuplicates?: boolean;
};
export type KeeperAssignmentUpsertWithWhereUniqueWithoutTeamInput = {
    where: Prisma.KeeperAssignmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.KeeperAssignmentUpdateWithoutTeamInput, Prisma.KeeperAssignmentUncheckedUpdateWithoutTeamInput>;
    create: Prisma.XOR<Prisma.KeeperAssignmentCreateWithoutTeamInput, Prisma.KeeperAssignmentUncheckedCreateWithoutTeamInput>;
};
export type KeeperAssignmentUpdateWithWhereUniqueWithoutTeamInput = {
    where: Prisma.KeeperAssignmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.KeeperAssignmentUpdateWithoutTeamInput, Prisma.KeeperAssignmentUncheckedUpdateWithoutTeamInput>;
};
export type KeeperAssignmentUpdateManyWithWhereWithoutTeamInput = {
    where: Prisma.KeeperAssignmentScalarWhereInput;
    data: Prisma.XOR<Prisma.KeeperAssignmentUpdateManyMutationInput, Prisma.KeeperAssignmentUncheckedUpdateManyWithoutTeamInput>;
};
export type KeeperAssignmentCreateManyPlayerInput = {
    id?: string;
    leagueId?: string | null;
    teamId?: string | null;
    keeperType?: string | null;
    season?: number | null;
};
export type KeeperAssignmentUpdateWithoutPlayerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    keeperType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutKeeperAssignmentsNestedInput;
    team?: Prisma.FantasyTeamUpdateOneWithoutKeeperAssignmentsNestedInput;
};
export type KeeperAssignmentUncheckedUpdateWithoutPlayerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    keeperType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type KeeperAssignmentUncheckedUpdateManyWithoutPlayerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    keeperType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type KeeperAssignmentCreateManyLeagueInput = {
    id?: string;
    teamId?: string | null;
    playerId?: number | null;
    keeperType?: string | null;
    season?: number | null;
};
export type KeeperAssignmentUpdateWithoutLeagueInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    keeperType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    team?: Prisma.FantasyTeamUpdateOneWithoutKeeperAssignmentsNestedInput;
    player?: Prisma.MlbPlayerUpdateOneWithoutKeeperAssignmentsNestedInput;
};
export type KeeperAssignmentUncheckedUpdateWithoutLeagueInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    teamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    playerId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    keeperType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type KeeperAssignmentUncheckedUpdateManyWithoutLeagueInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    teamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    playerId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    keeperType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type KeeperAssignmentCreateManyTeamInput = {
    id?: string;
    leagueId?: string | null;
    playerId?: number | null;
    keeperType?: string | null;
    season?: number | null;
};
export type KeeperAssignmentUpdateWithoutTeamInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    keeperType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutKeeperAssignmentsNestedInput;
    player?: Prisma.MlbPlayerUpdateOneWithoutKeeperAssignmentsNestedInput;
};
export type KeeperAssignmentUncheckedUpdateWithoutTeamInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    playerId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    keeperType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type KeeperAssignmentUncheckedUpdateManyWithoutTeamInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    playerId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    keeperType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type KeeperAssignmentSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    leagueId?: boolean;
    teamId?: boolean;
    playerId?: boolean;
    keeperType?: boolean;
    season?: boolean;
    league?: boolean | Prisma.KeeperAssignment$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.KeeperAssignment$teamArgs<ExtArgs>;
    player?: boolean | Prisma.KeeperAssignment$playerArgs<ExtArgs>;
}, ExtArgs["result"]["keeperAssignment"]>;
export type KeeperAssignmentSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    leagueId?: boolean;
    teamId?: boolean;
    playerId?: boolean;
    keeperType?: boolean;
    season?: boolean;
    league?: boolean | Prisma.KeeperAssignment$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.KeeperAssignment$teamArgs<ExtArgs>;
    player?: boolean | Prisma.KeeperAssignment$playerArgs<ExtArgs>;
}, ExtArgs["result"]["keeperAssignment"]>;
export type KeeperAssignmentSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    leagueId?: boolean;
    teamId?: boolean;
    playerId?: boolean;
    keeperType?: boolean;
    season?: boolean;
    league?: boolean | Prisma.KeeperAssignment$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.KeeperAssignment$teamArgs<ExtArgs>;
    player?: boolean | Prisma.KeeperAssignment$playerArgs<ExtArgs>;
}, ExtArgs["result"]["keeperAssignment"]>;
export type KeeperAssignmentSelectScalar = {
    id?: boolean;
    leagueId?: boolean;
    teamId?: boolean;
    playerId?: boolean;
    keeperType?: boolean;
    season?: boolean;
};
export type KeeperAssignmentOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "leagueId" | "teamId" | "playerId" | "keeperType" | "season", ExtArgs["result"]["keeperAssignment"]>;
export type KeeperAssignmentInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    league?: boolean | Prisma.KeeperAssignment$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.KeeperAssignment$teamArgs<ExtArgs>;
    player?: boolean | Prisma.KeeperAssignment$playerArgs<ExtArgs>;
};
export type KeeperAssignmentIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    league?: boolean | Prisma.KeeperAssignment$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.KeeperAssignment$teamArgs<ExtArgs>;
    player?: boolean | Prisma.KeeperAssignment$playerArgs<ExtArgs>;
};
export type KeeperAssignmentIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    league?: boolean | Prisma.KeeperAssignment$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.KeeperAssignment$teamArgs<ExtArgs>;
    player?: boolean | Prisma.KeeperAssignment$playerArgs<ExtArgs>;
};
export type $KeeperAssignmentPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "KeeperAssignment";
    objects: {
        league: Prisma.$FantasyLeaguePayload<ExtArgs> | null;
        team: Prisma.$FantasyTeamPayload<ExtArgs> | null;
        player: Prisma.$MlbPlayerPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        leagueId: string | null;
        teamId: string | null;
        playerId: number | null;
        keeperType: string | null;
        season: number | null;
    }, ExtArgs["result"]["keeperAssignment"]>;
    composites: {};
};
export type KeeperAssignmentGetPayload<S extends boolean | null | undefined | KeeperAssignmentDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$KeeperAssignmentPayload, S>;
export type KeeperAssignmentCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<KeeperAssignmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: KeeperAssignmentCountAggregateInputType | true;
};
export interface KeeperAssignmentDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['KeeperAssignment'];
        meta: {
            name: 'KeeperAssignment';
        };
    };
    findUnique<T extends KeeperAssignmentFindUniqueArgs>(args: Prisma.SelectSubset<T, KeeperAssignmentFindUniqueArgs<ExtArgs>>): Prisma.Prisma__KeeperAssignmentClient<runtime.Types.Result.GetResult<Prisma.$KeeperAssignmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends KeeperAssignmentFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, KeeperAssignmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__KeeperAssignmentClient<runtime.Types.Result.GetResult<Prisma.$KeeperAssignmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends KeeperAssignmentFindFirstArgs>(args?: Prisma.SelectSubset<T, KeeperAssignmentFindFirstArgs<ExtArgs>>): Prisma.Prisma__KeeperAssignmentClient<runtime.Types.Result.GetResult<Prisma.$KeeperAssignmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends KeeperAssignmentFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, KeeperAssignmentFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__KeeperAssignmentClient<runtime.Types.Result.GetResult<Prisma.$KeeperAssignmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends KeeperAssignmentFindManyArgs>(args?: Prisma.SelectSubset<T, KeeperAssignmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$KeeperAssignmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends KeeperAssignmentCreateArgs>(args: Prisma.SelectSubset<T, KeeperAssignmentCreateArgs<ExtArgs>>): Prisma.Prisma__KeeperAssignmentClient<runtime.Types.Result.GetResult<Prisma.$KeeperAssignmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends KeeperAssignmentCreateManyArgs>(args?: Prisma.SelectSubset<T, KeeperAssignmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends KeeperAssignmentCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, KeeperAssignmentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$KeeperAssignmentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends KeeperAssignmentDeleteArgs>(args: Prisma.SelectSubset<T, KeeperAssignmentDeleteArgs<ExtArgs>>): Prisma.Prisma__KeeperAssignmentClient<runtime.Types.Result.GetResult<Prisma.$KeeperAssignmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends KeeperAssignmentUpdateArgs>(args: Prisma.SelectSubset<T, KeeperAssignmentUpdateArgs<ExtArgs>>): Prisma.Prisma__KeeperAssignmentClient<runtime.Types.Result.GetResult<Prisma.$KeeperAssignmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends KeeperAssignmentDeleteManyArgs>(args?: Prisma.SelectSubset<T, KeeperAssignmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends KeeperAssignmentUpdateManyArgs>(args: Prisma.SelectSubset<T, KeeperAssignmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends KeeperAssignmentUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, KeeperAssignmentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$KeeperAssignmentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends KeeperAssignmentUpsertArgs>(args: Prisma.SelectSubset<T, KeeperAssignmentUpsertArgs<ExtArgs>>): Prisma.Prisma__KeeperAssignmentClient<runtime.Types.Result.GetResult<Prisma.$KeeperAssignmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends KeeperAssignmentCountArgs>(args?: Prisma.Subset<T, KeeperAssignmentCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], KeeperAssignmentCountAggregateOutputType> : number>;
    aggregate<T extends KeeperAssignmentAggregateArgs>(args: Prisma.Subset<T, KeeperAssignmentAggregateArgs>): Prisma.PrismaPromise<GetKeeperAssignmentAggregateType<T>>;
    groupBy<T extends KeeperAssignmentGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: KeeperAssignmentGroupByArgs['orderBy'];
    } : {
        orderBy?: KeeperAssignmentGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, KeeperAssignmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetKeeperAssignmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: KeeperAssignmentFieldRefs;
}
export interface Prisma__KeeperAssignmentClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    league<T extends Prisma.KeeperAssignment$leagueArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.KeeperAssignment$leagueArgs<ExtArgs>>): Prisma.Prisma__FantasyLeagueClient<runtime.Types.Result.GetResult<Prisma.$FantasyLeaguePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    team<T extends Prisma.KeeperAssignment$teamArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.KeeperAssignment$teamArgs<ExtArgs>>): Prisma.Prisma__FantasyTeamClient<runtime.Types.Result.GetResult<Prisma.$FantasyTeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    player<T extends Prisma.KeeperAssignment$playerArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.KeeperAssignment$playerArgs<ExtArgs>>): Prisma.Prisma__MlbPlayerClient<runtime.Types.Result.GetResult<Prisma.$MlbPlayerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface KeeperAssignmentFieldRefs {
    readonly id: Prisma.FieldRef<"KeeperAssignment", 'String'>;
    readonly leagueId: Prisma.FieldRef<"KeeperAssignment", 'String'>;
    readonly teamId: Prisma.FieldRef<"KeeperAssignment", 'String'>;
    readonly playerId: Prisma.FieldRef<"KeeperAssignment", 'Int'>;
    readonly keeperType: Prisma.FieldRef<"KeeperAssignment", 'String'>;
    readonly season: Prisma.FieldRef<"KeeperAssignment", 'Int'>;
}
export type KeeperAssignmentFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KeeperAssignmentSelect<ExtArgs> | null;
    omit?: Prisma.KeeperAssignmentOmit<ExtArgs> | null;
    include?: Prisma.KeeperAssignmentInclude<ExtArgs> | null;
    where: Prisma.KeeperAssignmentWhereUniqueInput;
};
export type KeeperAssignmentFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KeeperAssignmentSelect<ExtArgs> | null;
    omit?: Prisma.KeeperAssignmentOmit<ExtArgs> | null;
    include?: Prisma.KeeperAssignmentInclude<ExtArgs> | null;
    where: Prisma.KeeperAssignmentWhereUniqueInput;
};
export type KeeperAssignmentFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KeeperAssignmentSelect<ExtArgs> | null;
    omit?: Prisma.KeeperAssignmentOmit<ExtArgs> | null;
    include?: Prisma.KeeperAssignmentInclude<ExtArgs> | null;
    where?: Prisma.KeeperAssignmentWhereInput;
    orderBy?: Prisma.KeeperAssignmentOrderByWithRelationInput | Prisma.KeeperAssignmentOrderByWithRelationInput[];
    cursor?: Prisma.KeeperAssignmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.KeeperAssignmentScalarFieldEnum | Prisma.KeeperAssignmentScalarFieldEnum[];
};
export type KeeperAssignmentFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KeeperAssignmentSelect<ExtArgs> | null;
    omit?: Prisma.KeeperAssignmentOmit<ExtArgs> | null;
    include?: Prisma.KeeperAssignmentInclude<ExtArgs> | null;
    where?: Prisma.KeeperAssignmentWhereInput;
    orderBy?: Prisma.KeeperAssignmentOrderByWithRelationInput | Prisma.KeeperAssignmentOrderByWithRelationInput[];
    cursor?: Prisma.KeeperAssignmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.KeeperAssignmentScalarFieldEnum | Prisma.KeeperAssignmentScalarFieldEnum[];
};
export type KeeperAssignmentFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KeeperAssignmentSelect<ExtArgs> | null;
    omit?: Prisma.KeeperAssignmentOmit<ExtArgs> | null;
    include?: Prisma.KeeperAssignmentInclude<ExtArgs> | null;
    where?: Prisma.KeeperAssignmentWhereInput;
    orderBy?: Prisma.KeeperAssignmentOrderByWithRelationInput | Prisma.KeeperAssignmentOrderByWithRelationInput[];
    cursor?: Prisma.KeeperAssignmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.KeeperAssignmentScalarFieldEnum | Prisma.KeeperAssignmentScalarFieldEnum[];
};
export type KeeperAssignmentCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KeeperAssignmentSelect<ExtArgs> | null;
    omit?: Prisma.KeeperAssignmentOmit<ExtArgs> | null;
    include?: Prisma.KeeperAssignmentInclude<ExtArgs> | null;
    data?: Prisma.XOR<Prisma.KeeperAssignmentCreateInput, Prisma.KeeperAssignmentUncheckedCreateInput>;
};
export type KeeperAssignmentCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.KeeperAssignmentCreateManyInput | Prisma.KeeperAssignmentCreateManyInput[];
    skipDuplicates?: boolean;
};
export type KeeperAssignmentCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KeeperAssignmentSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.KeeperAssignmentOmit<ExtArgs> | null;
    data: Prisma.KeeperAssignmentCreateManyInput | Prisma.KeeperAssignmentCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.KeeperAssignmentIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type KeeperAssignmentUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KeeperAssignmentSelect<ExtArgs> | null;
    omit?: Prisma.KeeperAssignmentOmit<ExtArgs> | null;
    include?: Prisma.KeeperAssignmentInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.KeeperAssignmentUpdateInput, Prisma.KeeperAssignmentUncheckedUpdateInput>;
    where: Prisma.KeeperAssignmentWhereUniqueInput;
};
export type KeeperAssignmentUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.KeeperAssignmentUpdateManyMutationInput, Prisma.KeeperAssignmentUncheckedUpdateManyInput>;
    where?: Prisma.KeeperAssignmentWhereInput;
    limit?: number;
};
export type KeeperAssignmentUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KeeperAssignmentSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.KeeperAssignmentOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.KeeperAssignmentUpdateManyMutationInput, Prisma.KeeperAssignmentUncheckedUpdateManyInput>;
    where?: Prisma.KeeperAssignmentWhereInput;
    limit?: number;
    include?: Prisma.KeeperAssignmentIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type KeeperAssignmentUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KeeperAssignmentSelect<ExtArgs> | null;
    omit?: Prisma.KeeperAssignmentOmit<ExtArgs> | null;
    include?: Prisma.KeeperAssignmentInclude<ExtArgs> | null;
    where: Prisma.KeeperAssignmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.KeeperAssignmentCreateInput, Prisma.KeeperAssignmentUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.KeeperAssignmentUpdateInput, Prisma.KeeperAssignmentUncheckedUpdateInput>;
};
export type KeeperAssignmentDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KeeperAssignmentSelect<ExtArgs> | null;
    omit?: Prisma.KeeperAssignmentOmit<ExtArgs> | null;
    include?: Prisma.KeeperAssignmentInclude<ExtArgs> | null;
    where: Prisma.KeeperAssignmentWhereUniqueInput;
};
export type KeeperAssignmentDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.KeeperAssignmentWhereInput;
    limit?: number;
};
export type KeeperAssignment$leagueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyLeagueSelect<ExtArgs> | null;
    omit?: Prisma.FantasyLeagueOmit<ExtArgs> | null;
    include?: Prisma.FantasyLeagueInclude<ExtArgs> | null;
    where?: Prisma.FantasyLeagueWhereInput;
};
export type KeeperAssignment$teamArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTeamSelect<ExtArgs> | null;
    omit?: Prisma.FantasyTeamOmit<ExtArgs> | null;
    include?: Prisma.FantasyTeamInclude<ExtArgs> | null;
    where?: Prisma.FantasyTeamWhereInput;
};
export type KeeperAssignment$playerArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbPlayerSelect<ExtArgs> | null;
    omit?: Prisma.MlbPlayerOmit<ExtArgs> | null;
    include?: Prisma.MlbPlayerInclude<ExtArgs> | null;
    where?: Prisma.MlbPlayerWhereInput;
};
export type KeeperAssignmentDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.KeeperAssignmentSelect<ExtArgs> | null;
    omit?: Prisma.KeeperAssignmentOmit<ExtArgs> | null;
    include?: Prisma.KeeperAssignmentInclude<ExtArgs> | null;
};
export {};
