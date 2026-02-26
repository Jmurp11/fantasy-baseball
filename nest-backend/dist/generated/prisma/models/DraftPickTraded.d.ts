import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type DraftPickTradedModel = runtime.Types.Result.DefaultSelection<Prisma.$DraftPickTradedPayload>;
export type AggregateDraftPickTraded = {
    _count: DraftPickTradedCountAggregateOutputType | null;
    _avg: DraftPickTradedAvgAggregateOutputType | null;
    _sum: DraftPickTradedSumAggregateOutputType | null;
    _min: DraftPickTradedMinAggregateOutputType | null;
    _max: DraftPickTradedMaxAggregateOutputType | null;
};
export type DraftPickTradedAvgAggregateOutputType = {
    season: number | null;
    round: number | null;
};
export type DraftPickTradedSumAggregateOutputType = {
    season: number | null;
    round: number | null;
};
export type DraftPickTradedMinAggregateOutputType = {
    id: string | null;
    leagueId: string | null;
    originalTeamId: string | null;
    currentOwnerTeamId: string | null;
    season: number | null;
    round: number | null;
};
export type DraftPickTradedMaxAggregateOutputType = {
    id: string | null;
    leagueId: string | null;
    originalTeamId: string | null;
    currentOwnerTeamId: string | null;
    season: number | null;
    round: number | null;
};
export type DraftPickTradedCountAggregateOutputType = {
    id: number;
    leagueId: number;
    originalTeamId: number;
    currentOwnerTeamId: number;
    season: number;
    round: number;
    _all: number;
};
export type DraftPickTradedAvgAggregateInputType = {
    season?: true;
    round?: true;
};
export type DraftPickTradedSumAggregateInputType = {
    season?: true;
    round?: true;
};
export type DraftPickTradedMinAggregateInputType = {
    id?: true;
    leagueId?: true;
    originalTeamId?: true;
    currentOwnerTeamId?: true;
    season?: true;
    round?: true;
};
export type DraftPickTradedMaxAggregateInputType = {
    id?: true;
    leagueId?: true;
    originalTeamId?: true;
    currentOwnerTeamId?: true;
    season?: true;
    round?: true;
};
export type DraftPickTradedCountAggregateInputType = {
    id?: true;
    leagueId?: true;
    originalTeamId?: true;
    currentOwnerTeamId?: true;
    season?: true;
    round?: true;
    _all?: true;
};
export type DraftPickTradedAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DraftPickTradedWhereInput;
    orderBy?: Prisma.DraftPickTradedOrderByWithRelationInput | Prisma.DraftPickTradedOrderByWithRelationInput[];
    cursor?: Prisma.DraftPickTradedWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | DraftPickTradedCountAggregateInputType;
    _avg?: DraftPickTradedAvgAggregateInputType;
    _sum?: DraftPickTradedSumAggregateInputType;
    _min?: DraftPickTradedMinAggregateInputType;
    _max?: DraftPickTradedMaxAggregateInputType;
};
export type GetDraftPickTradedAggregateType<T extends DraftPickTradedAggregateArgs> = {
    [P in keyof T & keyof AggregateDraftPickTraded]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateDraftPickTraded[P]> : Prisma.GetScalarType<T[P], AggregateDraftPickTraded[P]>;
};
export type DraftPickTradedGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DraftPickTradedWhereInput;
    orderBy?: Prisma.DraftPickTradedOrderByWithAggregationInput | Prisma.DraftPickTradedOrderByWithAggregationInput[];
    by: Prisma.DraftPickTradedScalarFieldEnum[] | Prisma.DraftPickTradedScalarFieldEnum;
    having?: Prisma.DraftPickTradedScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: DraftPickTradedCountAggregateInputType | true;
    _avg?: DraftPickTradedAvgAggregateInputType;
    _sum?: DraftPickTradedSumAggregateInputType;
    _min?: DraftPickTradedMinAggregateInputType;
    _max?: DraftPickTradedMaxAggregateInputType;
};
export type DraftPickTradedGroupByOutputType = {
    id: string;
    leagueId: string | null;
    originalTeamId: string | null;
    currentOwnerTeamId: string | null;
    season: number | null;
    round: number | null;
    _count: DraftPickTradedCountAggregateOutputType | null;
    _avg: DraftPickTradedAvgAggregateOutputType | null;
    _sum: DraftPickTradedSumAggregateOutputType | null;
    _min: DraftPickTradedMinAggregateOutputType | null;
    _max: DraftPickTradedMaxAggregateOutputType | null;
};
type GetDraftPickTradedGroupByPayload<T extends DraftPickTradedGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<DraftPickTradedGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof DraftPickTradedGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], DraftPickTradedGroupByOutputType[P]> : Prisma.GetScalarType<T[P], DraftPickTradedGroupByOutputType[P]>;
}>>;
export type DraftPickTradedWhereInput = {
    AND?: Prisma.DraftPickTradedWhereInput | Prisma.DraftPickTradedWhereInput[];
    OR?: Prisma.DraftPickTradedWhereInput[];
    NOT?: Prisma.DraftPickTradedWhereInput | Prisma.DraftPickTradedWhereInput[];
    id?: Prisma.UuidFilter<"DraftPickTraded"> | string;
    leagueId?: Prisma.UuidNullableFilter<"DraftPickTraded"> | string | null;
    originalTeamId?: Prisma.UuidNullableFilter<"DraftPickTraded"> | string | null;
    currentOwnerTeamId?: Prisma.UuidNullableFilter<"DraftPickTraded"> | string | null;
    season?: Prisma.IntNullableFilter<"DraftPickTraded"> | number | null;
    round?: Prisma.IntNullableFilter<"DraftPickTraded"> | number | null;
    league?: Prisma.XOR<Prisma.FantasyLeagueNullableScalarRelationFilter, Prisma.FantasyLeagueWhereInput> | null;
    originalTeam?: Prisma.XOR<Prisma.FantasyTeamNullableScalarRelationFilter, Prisma.FantasyTeamWhereInput> | null;
    currentOwner?: Prisma.XOR<Prisma.FantasyTeamNullableScalarRelationFilter, Prisma.FantasyTeamWhereInput> | null;
};
export type DraftPickTradedOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrderInput | Prisma.SortOrder;
    originalTeamId?: Prisma.SortOrderInput | Prisma.SortOrder;
    currentOwnerTeamId?: Prisma.SortOrderInput | Prisma.SortOrder;
    season?: Prisma.SortOrderInput | Prisma.SortOrder;
    round?: Prisma.SortOrderInput | Prisma.SortOrder;
    league?: Prisma.FantasyLeagueOrderByWithRelationInput;
    originalTeam?: Prisma.FantasyTeamOrderByWithRelationInput;
    currentOwner?: Prisma.FantasyTeamOrderByWithRelationInput;
};
export type DraftPickTradedWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.DraftPickTradedWhereInput | Prisma.DraftPickTradedWhereInput[];
    OR?: Prisma.DraftPickTradedWhereInput[];
    NOT?: Prisma.DraftPickTradedWhereInput | Prisma.DraftPickTradedWhereInput[];
    leagueId?: Prisma.UuidNullableFilter<"DraftPickTraded"> | string | null;
    originalTeamId?: Prisma.UuidNullableFilter<"DraftPickTraded"> | string | null;
    currentOwnerTeamId?: Prisma.UuidNullableFilter<"DraftPickTraded"> | string | null;
    season?: Prisma.IntNullableFilter<"DraftPickTraded"> | number | null;
    round?: Prisma.IntNullableFilter<"DraftPickTraded"> | number | null;
    league?: Prisma.XOR<Prisma.FantasyLeagueNullableScalarRelationFilter, Prisma.FantasyLeagueWhereInput> | null;
    originalTeam?: Prisma.XOR<Prisma.FantasyTeamNullableScalarRelationFilter, Prisma.FantasyTeamWhereInput> | null;
    currentOwner?: Prisma.XOR<Prisma.FantasyTeamNullableScalarRelationFilter, Prisma.FantasyTeamWhereInput> | null;
}, "id">;
export type DraftPickTradedOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrderInput | Prisma.SortOrder;
    originalTeamId?: Prisma.SortOrderInput | Prisma.SortOrder;
    currentOwnerTeamId?: Prisma.SortOrderInput | Prisma.SortOrder;
    season?: Prisma.SortOrderInput | Prisma.SortOrder;
    round?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.DraftPickTradedCountOrderByAggregateInput;
    _avg?: Prisma.DraftPickTradedAvgOrderByAggregateInput;
    _max?: Prisma.DraftPickTradedMaxOrderByAggregateInput;
    _min?: Prisma.DraftPickTradedMinOrderByAggregateInput;
    _sum?: Prisma.DraftPickTradedSumOrderByAggregateInput;
};
export type DraftPickTradedScalarWhereWithAggregatesInput = {
    AND?: Prisma.DraftPickTradedScalarWhereWithAggregatesInput | Prisma.DraftPickTradedScalarWhereWithAggregatesInput[];
    OR?: Prisma.DraftPickTradedScalarWhereWithAggregatesInput[];
    NOT?: Prisma.DraftPickTradedScalarWhereWithAggregatesInput | Prisma.DraftPickTradedScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"DraftPickTraded"> | string;
    leagueId?: Prisma.UuidNullableWithAggregatesFilter<"DraftPickTraded"> | string | null;
    originalTeamId?: Prisma.UuidNullableWithAggregatesFilter<"DraftPickTraded"> | string | null;
    currentOwnerTeamId?: Prisma.UuidNullableWithAggregatesFilter<"DraftPickTraded"> | string | null;
    season?: Prisma.IntNullableWithAggregatesFilter<"DraftPickTraded"> | number | null;
    round?: Prisma.IntNullableWithAggregatesFilter<"DraftPickTraded"> | number | null;
};
export type DraftPickTradedCreateInput = {
    id?: string;
    season?: number | null;
    round?: number | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutDraftPicksTradedInput;
    originalTeam?: Prisma.FantasyTeamCreateNestedOneWithoutOriginalPicksInput;
    currentOwner?: Prisma.FantasyTeamCreateNestedOneWithoutCurrentPicksInput;
};
export type DraftPickTradedUncheckedCreateInput = {
    id?: string;
    leagueId?: string | null;
    originalTeamId?: string | null;
    currentOwnerTeamId?: string | null;
    season?: number | null;
    round?: number | null;
};
export type DraftPickTradedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    round?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutDraftPicksTradedNestedInput;
    originalTeam?: Prisma.FantasyTeamUpdateOneWithoutOriginalPicksNestedInput;
    currentOwner?: Prisma.FantasyTeamUpdateOneWithoutCurrentPicksNestedInput;
};
export type DraftPickTradedUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    originalTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    currentOwnerTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    round?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type DraftPickTradedCreateManyInput = {
    id?: string;
    leagueId?: string | null;
    originalTeamId?: string | null;
    currentOwnerTeamId?: string | null;
    season?: number | null;
    round?: number | null;
};
export type DraftPickTradedUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    round?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type DraftPickTradedUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    originalTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    currentOwnerTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    round?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type DraftPickTradedListRelationFilter = {
    every?: Prisma.DraftPickTradedWhereInput;
    some?: Prisma.DraftPickTradedWhereInput;
    none?: Prisma.DraftPickTradedWhereInput;
};
export type DraftPickTradedOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type DraftPickTradedCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrder;
    originalTeamId?: Prisma.SortOrder;
    currentOwnerTeamId?: Prisma.SortOrder;
    season?: Prisma.SortOrder;
    round?: Prisma.SortOrder;
};
export type DraftPickTradedAvgOrderByAggregateInput = {
    season?: Prisma.SortOrder;
    round?: Prisma.SortOrder;
};
export type DraftPickTradedMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrder;
    originalTeamId?: Prisma.SortOrder;
    currentOwnerTeamId?: Prisma.SortOrder;
    season?: Prisma.SortOrder;
    round?: Prisma.SortOrder;
};
export type DraftPickTradedMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrder;
    originalTeamId?: Prisma.SortOrder;
    currentOwnerTeamId?: Prisma.SortOrder;
    season?: Prisma.SortOrder;
    round?: Prisma.SortOrder;
};
export type DraftPickTradedSumOrderByAggregateInput = {
    season?: Prisma.SortOrder;
    round?: Prisma.SortOrder;
};
export type DraftPickTradedCreateNestedManyWithoutLeagueInput = {
    create?: Prisma.XOR<Prisma.DraftPickTradedCreateWithoutLeagueInput, Prisma.DraftPickTradedUncheckedCreateWithoutLeagueInput> | Prisma.DraftPickTradedCreateWithoutLeagueInput[] | Prisma.DraftPickTradedUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.DraftPickTradedCreateOrConnectWithoutLeagueInput | Prisma.DraftPickTradedCreateOrConnectWithoutLeagueInput[];
    createMany?: Prisma.DraftPickTradedCreateManyLeagueInputEnvelope;
    connect?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
};
export type DraftPickTradedUncheckedCreateNestedManyWithoutLeagueInput = {
    create?: Prisma.XOR<Prisma.DraftPickTradedCreateWithoutLeagueInput, Prisma.DraftPickTradedUncheckedCreateWithoutLeagueInput> | Prisma.DraftPickTradedCreateWithoutLeagueInput[] | Prisma.DraftPickTradedUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.DraftPickTradedCreateOrConnectWithoutLeagueInput | Prisma.DraftPickTradedCreateOrConnectWithoutLeagueInput[];
    createMany?: Prisma.DraftPickTradedCreateManyLeagueInputEnvelope;
    connect?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
};
export type DraftPickTradedUpdateManyWithoutLeagueNestedInput = {
    create?: Prisma.XOR<Prisma.DraftPickTradedCreateWithoutLeagueInput, Prisma.DraftPickTradedUncheckedCreateWithoutLeagueInput> | Prisma.DraftPickTradedCreateWithoutLeagueInput[] | Prisma.DraftPickTradedUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.DraftPickTradedCreateOrConnectWithoutLeagueInput | Prisma.DraftPickTradedCreateOrConnectWithoutLeagueInput[];
    upsert?: Prisma.DraftPickTradedUpsertWithWhereUniqueWithoutLeagueInput | Prisma.DraftPickTradedUpsertWithWhereUniqueWithoutLeagueInput[];
    createMany?: Prisma.DraftPickTradedCreateManyLeagueInputEnvelope;
    set?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
    disconnect?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
    delete?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
    connect?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
    update?: Prisma.DraftPickTradedUpdateWithWhereUniqueWithoutLeagueInput | Prisma.DraftPickTradedUpdateWithWhereUniqueWithoutLeagueInput[];
    updateMany?: Prisma.DraftPickTradedUpdateManyWithWhereWithoutLeagueInput | Prisma.DraftPickTradedUpdateManyWithWhereWithoutLeagueInput[];
    deleteMany?: Prisma.DraftPickTradedScalarWhereInput | Prisma.DraftPickTradedScalarWhereInput[];
};
export type DraftPickTradedUncheckedUpdateManyWithoutLeagueNestedInput = {
    create?: Prisma.XOR<Prisma.DraftPickTradedCreateWithoutLeagueInput, Prisma.DraftPickTradedUncheckedCreateWithoutLeagueInput> | Prisma.DraftPickTradedCreateWithoutLeagueInput[] | Prisma.DraftPickTradedUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.DraftPickTradedCreateOrConnectWithoutLeagueInput | Prisma.DraftPickTradedCreateOrConnectWithoutLeagueInput[];
    upsert?: Prisma.DraftPickTradedUpsertWithWhereUniqueWithoutLeagueInput | Prisma.DraftPickTradedUpsertWithWhereUniqueWithoutLeagueInput[];
    createMany?: Prisma.DraftPickTradedCreateManyLeagueInputEnvelope;
    set?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
    disconnect?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
    delete?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
    connect?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
    update?: Prisma.DraftPickTradedUpdateWithWhereUniqueWithoutLeagueInput | Prisma.DraftPickTradedUpdateWithWhereUniqueWithoutLeagueInput[];
    updateMany?: Prisma.DraftPickTradedUpdateManyWithWhereWithoutLeagueInput | Prisma.DraftPickTradedUpdateManyWithWhereWithoutLeagueInput[];
    deleteMany?: Prisma.DraftPickTradedScalarWhereInput | Prisma.DraftPickTradedScalarWhereInput[];
};
export type DraftPickTradedCreateNestedManyWithoutOriginalTeamInput = {
    create?: Prisma.XOR<Prisma.DraftPickTradedCreateWithoutOriginalTeamInput, Prisma.DraftPickTradedUncheckedCreateWithoutOriginalTeamInput> | Prisma.DraftPickTradedCreateWithoutOriginalTeamInput[] | Prisma.DraftPickTradedUncheckedCreateWithoutOriginalTeamInput[];
    connectOrCreate?: Prisma.DraftPickTradedCreateOrConnectWithoutOriginalTeamInput | Prisma.DraftPickTradedCreateOrConnectWithoutOriginalTeamInput[];
    createMany?: Prisma.DraftPickTradedCreateManyOriginalTeamInputEnvelope;
    connect?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
};
export type DraftPickTradedCreateNestedManyWithoutCurrentOwnerInput = {
    create?: Prisma.XOR<Prisma.DraftPickTradedCreateWithoutCurrentOwnerInput, Prisma.DraftPickTradedUncheckedCreateWithoutCurrentOwnerInput> | Prisma.DraftPickTradedCreateWithoutCurrentOwnerInput[] | Prisma.DraftPickTradedUncheckedCreateWithoutCurrentOwnerInput[];
    connectOrCreate?: Prisma.DraftPickTradedCreateOrConnectWithoutCurrentOwnerInput | Prisma.DraftPickTradedCreateOrConnectWithoutCurrentOwnerInput[];
    createMany?: Prisma.DraftPickTradedCreateManyCurrentOwnerInputEnvelope;
    connect?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
};
export type DraftPickTradedUncheckedCreateNestedManyWithoutOriginalTeamInput = {
    create?: Prisma.XOR<Prisma.DraftPickTradedCreateWithoutOriginalTeamInput, Prisma.DraftPickTradedUncheckedCreateWithoutOriginalTeamInput> | Prisma.DraftPickTradedCreateWithoutOriginalTeamInput[] | Prisma.DraftPickTradedUncheckedCreateWithoutOriginalTeamInput[];
    connectOrCreate?: Prisma.DraftPickTradedCreateOrConnectWithoutOriginalTeamInput | Prisma.DraftPickTradedCreateOrConnectWithoutOriginalTeamInput[];
    createMany?: Prisma.DraftPickTradedCreateManyOriginalTeamInputEnvelope;
    connect?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
};
export type DraftPickTradedUncheckedCreateNestedManyWithoutCurrentOwnerInput = {
    create?: Prisma.XOR<Prisma.DraftPickTradedCreateWithoutCurrentOwnerInput, Prisma.DraftPickTradedUncheckedCreateWithoutCurrentOwnerInput> | Prisma.DraftPickTradedCreateWithoutCurrentOwnerInput[] | Prisma.DraftPickTradedUncheckedCreateWithoutCurrentOwnerInput[];
    connectOrCreate?: Prisma.DraftPickTradedCreateOrConnectWithoutCurrentOwnerInput | Prisma.DraftPickTradedCreateOrConnectWithoutCurrentOwnerInput[];
    createMany?: Prisma.DraftPickTradedCreateManyCurrentOwnerInputEnvelope;
    connect?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
};
export type DraftPickTradedUpdateManyWithoutOriginalTeamNestedInput = {
    create?: Prisma.XOR<Prisma.DraftPickTradedCreateWithoutOriginalTeamInput, Prisma.DraftPickTradedUncheckedCreateWithoutOriginalTeamInput> | Prisma.DraftPickTradedCreateWithoutOriginalTeamInput[] | Prisma.DraftPickTradedUncheckedCreateWithoutOriginalTeamInput[];
    connectOrCreate?: Prisma.DraftPickTradedCreateOrConnectWithoutOriginalTeamInput | Prisma.DraftPickTradedCreateOrConnectWithoutOriginalTeamInput[];
    upsert?: Prisma.DraftPickTradedUpsertWithWhereUniqueWithoutOriginalTeamInput | Prisma.DraftPickTradedUpsertWithWhereUniqueWithoutOriginalTeamInput[];
    createMany?: Prisma.DraftPickTradedCreateManyOriginalTeamInputEnvelope;
    set?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
    disconnect?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
    delete?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
    connect?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
    update?: Prisma.DraftPickTradedUpdateWithWhereUniqueWithoutOriginalTeamInput | Prisma.DraftPickTradedUpdateWithWhereUniqueWithoutOriginalTeamInput[];
    updateMany?: Prisma.DraftPickTradedUpdateManyWithWhereWithoutOriginalTeamInput | Prisma.DraftPickTradedUpdateManyWithWhereWithoutOriginalTeamInput[];
    deleteMany?: Prisma.DraftPickTradedScalarWhereInput | Prisma.DraftPickTradedScalarWhereInput[];
};
export type DraftPickTradedUpdateManyWithoutCurrentOwnerNestedInput = {
    create?: Prisma.XOR<Prisma.DraftPickTradedCreateWithoutCurrentOwnerInput, Prisma.DraftPickTradedUncheckedCreateWithoutCurrentOwnerInput> | Prisma.DraftPickTradedCreateWithoutCurrentOwnerInput[] | Prisma.DraftPickTradedUncheckedCreateWithoutCurrentOwnerInput[];
    connectOrCreate?: Prisma.DraftPickTradedCreateOrConnectWithoutCurrentOwnerInput | Prisma.DraftPickTradedCreateOrConnectWithoutCurrentOwnerInput[];
    upsert?: Prisma.DraftPickTradedUpsertWithWhereUniqueWithoutCurrentOwnerInput | Prisma.DraftPickTradedUpsertWithWhereUniqueWithoutCurrentOwnerInput[];
    createMany?: Prisma.DraftPickTradedCreateManyCurrentOwnerInputEnvelope;
    set?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
    disconnect?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
    delete?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
    connect?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
    update?: Prisma.DraftPickTradedUpdateWithWhereUniqueWithoutCurrentOwnerInput | Prisma.DraftPickTradedUpdateWithWhereUniqueWithoutCurrentOwnerInput[];
    updateMany?: Prisma.DraftPickTradedUpdateManyWithWhereWithoutCurrentOwnerInput | Prisma.DraftPickTradedUpdateManyWithWhereWithoutCurrentOwnerInput[];
    deleteMany?: Prisma.DraftPickTradedScalarWhereInput | Prisma.DraftPickTradedScalarWhereInput[];
};
export type DraftPickTradedUncheckedUpdateManyWithoutOriginalTeamNestedInput = {
    create?: Prisma.XOR<Prisma.DraftPickTradedCreateWithoutOriginalTeamInput, Prisma.DraftPickTradedUncheckedCreateWithoutOriginalTeamInput> | Prisma.DraftPickTradedCreateWithoutOriginalTeamInput[] | Prisma.DraftPickTradedUncheckedCreateWithoutOriginalTeamInput[];
    connectOrCreate?: Prisma.DraftPickTradedCreateOrConnectWithoutOriginalTeamInput | Prisma.DraftPickTradedCreateOrConnectWithoutOriginalTeamInput[];
    upsert?: Prisma.DraftPickTradedUpsertWithWhereUniqueWithoutOriginalTeamInput | Prisma.DraftPickTradedUpsertWithWhereUniqueWithoutOriginalTeamInput[];
    createMany?: Prisma.DraftPickTradedCreateManyOriginalTeamInputEnvelope;
    set?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
    disconnect?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
    delete?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
    connect?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
    update?: Prisma.DraftPickTradedUpdateWithWhereUniqueWithoutOriginalTeamInput | Prisma.DraftPickTradedUpdateWithWhereUniqueWithoutOriginalTeamInput[];
    updateMany?: Prisma.DraftPickTradedUpdateManyWithWhereWithoutOriginalTeamInput | Prisma.DraftPickTradedUpdateManyWithWhereWithoutOriginalTeamInput[];
    deleteMany?: Prisma.DraftPickTradedScalarWhereInput | Prisma.DraftPickTradedScalarWhereInput[];
};
export type DraftPickTradedUncheckedUpdateManyWithoutCurrentOwnerNestedInput = {
    create?: Prisma.XOR<Prisma.DraftPickTradedCreateWithoutCurrentOwnerInput, Prisma.DraftPickTradedUncheckedCreateWithoutCurrentOwnerInput> | Prisma.DraftPickTradedCreateWithoutCurrentOwnerInput[] | Prisma.DraftPickTradedUncheckedCreateWithoutCurrentOwnerInput[];
    connectOrCreate?: Prisma.DraftPickTradedCreateOrConnectWithoutCurrentOwnerInput | Prisma.DraftPickTradedCreateOrConnectWithoutCurrentOwnerInput[];
    upsert?: Prisma.DraftPickTradedUpsertWithWhereUniqueWithoutCurrentOwnerInput | Prisma.DraftPickTradedUpsertWithWhereUniqueWithoutCurrentOwnerInput[];
    createMany?: Prisma.DraftPickTradedCreateManyCurrentOwnerInputEnvelope;
    set?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
    disconnect?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
    delete?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
    connect?: Prisma.DraftPickTradedWhereUniqueInput | Prisma.DraftPickTradedWhereUniqueInput[];
    update?: Prisma.DraftPickTradedUpdateWithWhereUniqueWithoutCurrentOwnerInput | Prisma.DraftPickTradedUpdateWithWhereUniqueWithoutCurrentOwnerInput[];
    updateMany?: Prisma.DraftPickTradedUpdateManyWithWhereWithoutCurrentOwnerInput | Prisma.DraftPickTradedUpdateManyWithWhereWithoutCurrentOwnerInput[];
    deleteMany?: Prisma.DraftPickTradedScalarWhereInput | Prisma.DraftPickTradedScalarWhereInput[];
};
export type DraftPickTradedCreateWithoutLeagueInput = {
    id?: string;
    season?: number | null;
    round?: number | null;
    originalTeam?: Prisma.FantasyTeamCreateNestedOneWithoutOriginalPicksInput;
    currentOwner?: Prisma.FantasyTeamCreateNestedOneWithoutCurrentPicksInput;
};
export type DraftPickTradedUncheckedCreateWithoutLeagueInput = {
    id?: string;
    originalTeamId?: string | null;
    currentOwnerTeamId?: string | null;
    season?: number | null;
    round?: number | null;
};
export type DraftPickTradedCreateOrConnectWithoutLeagueInput = {
    where: Prisma.DraftPickTradedWhereUniqueInput;
    create: Prisma.XOR<Prisma.DraftPickTradedCreateWithoutLeagueInput, Prisma.DraftPickTradedUncheckedCreateWithoutLeagueInput>;
};
export type DraftPickTradedCreateManyLeagueInputEnvelope = {
    data: Prisma.DraftPickTradedCreateManyLeagueInput | Prisma.DraftPickTradedCreateManyLeagueInput[];
    skipDuplicates?: boolean;
};
export type DraftPickTradedUpsertWithWhereUniqueWithoutLeagueInput = {
    where: Prisma.DraftPickTradedWhereUniqueInput;
    update: Prisma.XOR<Prisma.DraftPickTradedUpdateWithoutLeagueInput, Prisma.DraftPickTradedUncheckedUpdateWithoutLeagueInput>;
    create: Prisma.XOR<Prisma.DraftPickTradedCreateWithoutLeagueInput, Prisma.DraftPickTradedUncheckedCreateWithoutLeagueInput>;
};
export type DraftPickTradedUpdateWithWhereUniqueWithoutLeagueInput = {
    where: Prisma.DraftPickTradedWhereUniqueInput;
    data: Prisma.XOR<Prisma.DraftPickTradedUpdateWithoutLeagueInput, Prisma.DraftPickTradedUncheckedUpdateWithoutLeagueInput>;
};
export type DraftPickTradedUpdateManyWithWhereWithoutLeagueInput = {
    where: Prisma.DraftPickTradedScalarWhereInput;
    data: Prisma.XOR<Prisma.DraftPickTradedUpdateManyMutationInput, Prisma.DraftPickTradedUncheckedUpdateManyWithoutLeagueInput>;
};
export type DraftPickTradedScalarWhereInput = {
    AND?: Prisma.DraftPickTradedScalarWhereInput | Prisma.DraftPickTradedScalarWhereInput[];
    OR?: Prisma.DraftPickTradedScalarWhereInput[];
    NOT?: Prisma.DraftPickTradedScalarWhereInput | Prisma.DraftPickTradedScalarWhereInput[];
    id?: Prisma.UuidFilter<"DraftPickTraded"> | string;
    leagueId?: Prisma.UuidNullableFilter<"DraftPickTraded"> | string | null;
    originalTeamId?: Prisma.UuidNullableFilter<"DraftPickTraded"> | string | null;
    currentOwnerTeamId?: Prisma.UuidNullableFilter<"DraftPickTraded"> | string | null;
    season?: Prisma.IntNullableFilter<"DraftPickTraded"> | number | null;
    round?: Prisma.IntNullableFilter<"DraftPickTraded"> | number | null;
};
export type DraftPickTradedCreateWithoutOriginalTeamInput = {
    id?: string;
    season?: number | null;
    round?: number | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutDraftPicksTradedInput;
    currentOwner?: Prisma.FantasyTeamCreateNestedOneWithoutCurrentPicksInput;
};
export type DraftPickTradedUncheckedCreateWithoutOriginalTeamInput = {
    id?: string;
    leagueId?: string | null;
    currentOwnerTeamId?: string | null;
    season?: number | null;
    round?: number | null;
};
export type DraftPickTradedCreateOrConnectWithoutOriginalTeamInput = {
    where: Prisma.DraftPickTradedWhereUniqueInput;
    create: Prisma.XOR<Prisma.DraftPickTradedCreateWithoutOriginalTeamInput, Prisma.DraftPickTradedUncheckedCreateWithoutOriginalTeamInput>;
};
export type DraftPickTradedCreateManyOriginalTeamInputEnvelope = {
    data: Prisma.DraftPickTradedCreateManyOriginalTeamInput | Prisma.DraftPickTradedCreateManyOriginalTeamInput[];
    skipDuplicates?: boolean;
};
export type DraftPickTradedCreateWithoutCurrentOwnerInput = {
    id?: string;
    season?: number | null;
    round?: number | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutDraftPicksTradedInput;
    originalTeam?: Prisma.FantasyTeamCreateNestedOneWithoutOriginalPicksInput;
};
export type DraftPickTradedUncheckedCreateWithoutCurrentOwnerInput = {
    id?: string;
    leagueId?: string | null;
    originalTeamId?: string | null;
    season?: number | null;
    round?: number | null;
};
export type DraftPickTradedCreateOrConnectWithoutCurrentOwnerInput = {
    where: Prisma.DraftPickTradedWhereUniqueInput;
    create: Prisma.XOR<Prisma.DraftPickTradedCreateWithoutCurrentOwnerInput, Prisma.DraftPickTradedUncheckedCreateWithoutCurrentOwnerInput>;
};
export type DraftPickTradedCreateManyCurrentOwnerInputEnvelope = {
    data: Prisma.DraftPickTradedCreateManyCurrentOwnerInput | Prisma.DraftPickTradedCreateManyCurrentOwnerInput[];
    skipDuplicates?: boolean;
};
export type DraftPickTradedUpsertWithWhereUniqueWithoutOriginalTeamInput = {
    where: Prisma.DraftPickTradedWhereUniqueInput;
    update: Prisma.XOR<Prisma.DraftPickTradedUpdateWithoutOriginalTeamInput, Prisma.DraftPickTradedUncheckedUpdateWithoutOriginalTeamInput>;
    create: Prisma.XOR<Prisma.DraftPickTradedCreateWithoutOriginalTeamInput, Prisma.DraftPickTradedUncheckedCreateWithoutOriginalTeamInput>;
};
export type DraftPickTradedUpdateWithWhereUniqueWithoutOriginalTeamInput = {
    where: Prisma.DraftPickTradedWhereUniqueInput;
    data: Prisma.XOR<Prisma.DraftPickTradedUpdateWithoutOriginalTeamInput, Prisma.DraftPickTradedUncheckedUpdateWithoutOriginalTeamInput>;
};
export type DraftPickTradedUpdateManyWithWhereWithoutOriginalTeamInput = {
    where: Prisma.DraftPickTradedScalarWhereInput;
    data: Prisma.XOR<Prisma.DraftPickTradedUpdateManyMutationInput, Prisma.DraftPickTradedUncheckedUpdateManyWithoutOriginalTeamInput>;
};
export type DraftPickTradedUpsertWithWhereUniqueWithoutCurrentOwnerInput = {
    where: Prisma.DraftPickTradedWhereUniqueInput;
    update: Prisma.XOR<Prisma.DraftPickTradedUpdateWithoutCurrentOwnerInput, Prisma.DraftPickTradedUncheckedUpdateWithoutCurrentOwnerInput>;
    create: Prisma.XOR<Prisma.DraftPickTradedCreateWithoutCurrentOwnerInput, Prisma.DraftPickTradedUncheckedCreateWithoutCurrentOwnerInput>;
};
export type DraftPickTradedUpdateWithWhereUniqueWithoutCurrentOwnerInput = {
    where: Prisma.DraftPickTradedWhereUniqueInput;
    data: Prisma.XOR<Prisma.DraftPickTradedUpdateWithoutCurrentOwnerInput, Prisma.DraftPickTradedUncheckedUpdateWithoutCurrentOwnerInput>;
};
export type DraftPickTradedUpdateManyWithWhereWithoutCurrentOwnerInput = {
    where: Prisma.DraftPickTradedScalarWhereInput;
    data: Prisma.XOR<Prisma.DraftPickTradedUpdateManyMutationInput, Prisma.DraftPickTradedUncheckedUpdateManyWithoutCurrentOwnerInput>;
};
export type DraftPickTradedCreateManyLeagueInput = {
    id?: string;
    originalTeamId?: string | null;
    currentOwnerTeamId?: string | null;
    season?: number | null;
    round?: number | null;
};
export type DraftPickTradedUpdateWithoutLeagueInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    round?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    originalTeam?: Prisma.FantasyTeamUpdateOneWithoutOriginalPicksNestedInput;
    currentOwner?: Prisma.FantasyTeamUpdateOneWithoutCurrentPicksNestedInput;
};
export type DraftPickTradedUncheckedUpdateWithoutLeagueInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    originalTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    currentOwnerTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    round?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type DraftPickTradedUncheckedUpdateManyWithoutLeagueInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    originalTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    currentOwnerTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    round?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type DraftPickTradedCreateManyOriginalTeamInput = {
    id?: string;
    leagueId?: string | null;
    currentOwnerTeamId?: string | null;
    season?: number | null;
    round?: number | null;
};
export type DraftPickTradedCreateManyCurrentOwnerInput = {
    id?: string;
    leagueId?: string | null;
    originalTeamId?: string | null;
    season?: number | null;
    round?: number | null;
};
export type DraftPickTradedUpdateWithoutOriginalTeamInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    round?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutDraftPicksTradedNestedInput;
    currentOwner?: Prisma.FantasyTeamUpdateOneWithoutCurrentPicksNestedInput;
};
export type DraftPickTradedUncheckedUpdateWithoutOriginalTeamInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    currentOwnerTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    round?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type DraftPickTradedUncheckedUpdateManyWithoutOriginalTeamInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    currentOwnerTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    round?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type DraftPickTradedUpdateWithoutCurrentOwnerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    round?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutDraftPicksTradedNestedInput;
    originalTeam?: Prisma.FantasyTeamUpdateOneWithoutOriginalPicksNestedInput;
};
export type DraftPickTradedUncheckedUpdateWithoutCurrentOwnerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    originalTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    round?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type DraftPickTradedUncheckedUpdateManyWithoutCurrentOwnerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    originalTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    round?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type DraftPickTradedSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    leagueId?: boolean;
    originalTeamId?: boolean;
    currentOwnerTeamId?: boolean;
    season?: boolean;
    round?: boolean;
    league?: boolean | Prisma.DraftPickTraded$leagueArgs<ExtArgs>;
    originalTeam?: boolean | Prisma.DraftPickTraded$originalTeamArgs<ExtArgs>;
    currentOwner?: boolean | Prisma.DraftPickTraded$currentOwnerArgs<ExtArgs>;
}, ExtArgs["result"]["draftPickTraded"]>;
export type DraftPickTradedSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    leagueId?: boolean;
    originalTeamId?: boolean;
    currentOwnerTeamId?: boolean;
    season?: boolean;
    round?: boolean;
    league?: boolean | Prisma.DraftPickTraded$leagueArgs<ExtArgs>;
    originalTeam?: boolean | Prisma.DraftPickTraded$originalTeamArgs<ExtArgs>;
    currentOwner?: boolean | Prisma.DraftPickTraded$currentOwnerArgs<ExtArgs>;
}, ExtArgs["result"]["draftPickTraded"]>;
export type DraftPickTradedSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    leagueId?: boolean;
    originalTeamId?: boolean;
    currentOwnerTeamId?: boolean;
    season?: boolean;
    round?: boolean;
    league?: boolean | Prisma.DraftPickTraded$leagueArgs<ExtArgs>;
    originalTeam?: boolean | Prisma.DraftPickTraded$originalTeamArgs<ExtArgs>;
    currentOwner?: boolean | Prisma.DraftPickTraded$currentOwnerArgs<ExtArgs>;
}, ExtArgs["result"]["draftPickTraded"]>;
export type DraftPickTradedSelectScalar = {
    id?: boolean;
    leagueId?: boolean;
    originalTeamId?: boolean;
    currentOwnerTeamId?: boolean;
    season?: boolean;
    round?: boolean;
};
export type DraftPickTradedOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "leagueId" | "originalTeamId" | "currentOwnerTeamId" | "season" | "round", ExtArgs["result"]["draftPickTraded"]>;
export type DraftPickTradedInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    league?: boolean | Prisma.DraftPickTraded$leagueArgs<ExtArgs>;
    originalTeam?: boolean | Prisma.DraftPickTraded$originalTeamArgs<ExtArgs>;
    currentOwner?: boolean | Prisma.DraftPickTraded$currentOwnerArgs<ExtArgs>;
};
export type DraftPickTradedIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    league?: boolean | Prisma.DraftPickTraded$leagueArgs<ExtArgs>;
    originalTeam?: boolean | Prisma.DraftPickTraded$originalTeamArgs<ExtArgs>;
    currentOwner?: boolean | Prisma.DraftPickTraded$currentOwnerArgs<ExtArgs>;
};
export type DraftPickTradedIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    league?: boolean | Prisma.DraftPickTraded$leagueArgs<ExtArgs>;
    originalTeam?: boolean | Prisma.DraftPickTraded$originalTeamArgs<ExtArgs>;
    currentOwner?: boolean | Prisma.DraftPickTraded$currentOwnerArgs<ExtArgs>;
};
export type $DraftPickTradedPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "DraftPickTraded";
    objects: {
        league: Prisma.$FantasyLeaguePayload<ExtArgs> | null;
        originalTeam: Prisma.$FantasyTeamPayload<ExtArgs> | null;
        currentOwner: Prisma.$FantasyTeamPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        leagueId: string | null;
        originalTeamId: string | null;
        currentOwnerTeamId: string | null;
        season: number | null;
        round: number | null;
    }, ExtArgs["result"]["draftPickTraded"]>;
    composites: {};
};
export type DraftPickTradedGetPayload<S extends boolean | null | undefined | DraftPickTradedDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$DraftPickTradedPayload, S>;
export type DraftPickTradedCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<DraftPickTradedFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: DraftPickTradedCountAggregateInputType | true;
};
export interface DraftPickTradedDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['DraftPickTraded'];
        meta: {
            name: 'DraftPickTraded';
        };
    };
    findUnique<T extends DraftPickTradedFindUniqueArgs>(args: Prisma.SelectSubset<T, DraftPickTradedFindUniqueArgs<ExtArgs>>): Prisma.Prisma__DraftPickTradedClient<runtime.Types.Result.GetResult<Prisma.$DraftPickTradedPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends DraftPickTradedFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, DraftPickTradedFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__DraftPickTradedClient<runtime.Types.Result.GetResult<Prisma.$DraftPickTradedPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends DraftPickTradedFindFirstArgs>(args?: Prisma.SelectSubset<T, DraftPickTradedFindFirstArgs<ExtArgs>>): Prisma.Prisma__DraftPickTradedClient<runtime.Types.Result.GetResult<Prisma.$DraftPickTradedPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends DraftPickTradedFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, DraftPickTradedFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__DraftPickTradedClient<runtime.Types.Result.GetResult<Prisma.$DraftPickTradedPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends DraftPickTradedFindManyArgs>(args?: Prisma.SelectSubset<T, DraftPickTradedFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DraftPickTradedPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends DraftPickTradedCreateArgs>(args: Prisma.SelectSubset<T, DraftPickTradedCreateArgs<ExtArgs>>): Prisma.Prisma__DraftPickTradedClient<runtime.Types.Result.GetResult<Prisma.$DraftPickTradedPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends DraftPickTradedCreateManyArgs>(args?: Prisma.SelectSubset<T, DraftPickTradedCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends DraftPickTradedCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, DraftPickTradedCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DraftPickTradedPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends DraftPickTradedDeleteArgs>(args: Prisma.SelectSubset<T, DraftPickTradedDeleteArgs<ExtArgs>>): Prisma.Prisma__DraftPickTradedClient<runtime.Types.Result.GetResult<Prisma.$DraftPickTradedPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends DraftPickTradedUpdateArgs>(args: Prisma.SelectSubset<T, DraftPickTradedUpdateArgs<ExtArgs>>): Prisma.Prisma__DraftPickTradedClient<runtime.Types.Result.GetResult<Prisma.$DraftPickTradedPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends DraftPickTradedDeleteManyArgs>(args?: Prisma.SelectSubset<T, DraftPickTradedDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends DraftPickTradedUpdateManyArgs>(args: Prisma.SelectSubset<T, DraftPickTradedUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends DraftPickTradedUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, DraftPickTradedUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DraftPickTradedPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends DraftPickTradedUpsertArgs>(args: Prisma.SelectSubset<T, DraftPickTradedUpsertArgs<ExtArgs>>): Prisma.Prisma__DraftPickTradedClient<runtime.Types.Result.GetResult<Prisma.$DraftPickTradedPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends DraftPickTradedCountArgs>(args?: Prisma.Subset<T, DraftPickTradedCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], DraftPickTradedCountAggregateOutputType> : number>;
    aggregate<T extends DraftPickTradedAggregateArgs>(args: Prisma.Subset<T, DraftPickTradedAggregateArgs>): Prisma.PrismaPromise<GetDraftPickTradedAggregateType<T>>;
    groupBy<T extends DraftPickTradedGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: DraftPickTradedGroupByArgs['orderBy'];
    } : {
        orderBy?: DraftPickTradedGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, DraftPickTradedGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDraftPickTradedGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: DraftPickTradedFieldRefs;
}
export interface Prisma__DraftPickTradedClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    league<T extends Prisma.DraftPickTraded$leagueArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.DraftPickTraded$leagueArgs<ExtArgs>>): Prisma.Prisma__FantasyLeagueClient<runtime.Types.Result.GetResult<Prisma.$FantasyLeaguePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    originalTeam<T extends Prisma.DraftPickTraded$originalTeamArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.DraftPickTraded$originalTeamArgs<ExtArgs>>): Prisma.Prisma__FantasyTeamClient<runtime.Types.Result.GetResult<Prisma.$FantasyTeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    currentOwner<T extends Prisma.DraftPickTraded$currentOwnerArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.DraftPickTraded$currentOwnerArgs<ExtArgs>>): Prisma.Prisma__FantasyTeamClient<runtime.Types.Result.GetResult<Prisma.$FantasyTeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface DraftPickTradedFieldRefs {
    readonly id: Prisma.FieldRef<"DraftPickTraded", 'String'>;
    readonly leagueId: Prisma.FieldRef<"DraftPickTraded", 'String'>;
    readonly originalTeamId: Prisma.FieldRef<"DraftPickTraded", 'String'>;
    readonly currentOwnerTeamId: Prisma.FieldRef<"DraftPickTraded", 'String'>;
    readonly season: Prisma.FieldRef<"DraftPickTraded", 'Int'>;
    readonly round: Prisma.FieldRef<"DraftPickTraded", 'Int'>;
}
export type DraftPickTradedFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DraftPickTradedSelect<ExtArgs> | null;
    omit?: Prisma.DraftPickTradedOmit<ExtArgs> | null;
    include?: Prisma.DraftPickTradedInclude<ExtArgs> | null;
    where: Prisma.DraftPickTradedWhereUniqueInput;
};
export type DraftPickTradedFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DraftPickTradedSelect<ExtArgs> | null;
    omit?: Prisma.DraftPickTradedOmit<ExtArgs> | null;
    include?: Prisma.DraftPickTradedInclude<ExtArgs> | null;
    where: Prisma.DraftPickTradedWhereUniqueInput;
};
export type DraftPickTradedFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DraftPickTradedSelect<ExtArgs> | null;
    omit?: Prisma.DraftPickTradedOmit<ExtArgs> | null;
    include?: Prisma.DraftPickTradedInclude<ExtArgs> | null;
    where?: Prisma.DraftPickTradedWhereInput;
    orderBy?: Prisma.DraftPickTradedOrderByWithRelationInput | Prisma.DraftPickTradedOrderByWithRelationInput[];
    cursor?: Prisma.DraftPickTradedWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DraftPickTradedScalarFieldEnum | Prisma.DraftPickTradedScalarFieldEnum[];
};
export type DraftPickTradedFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DraftPickTradedSelect<ExtArgs> | null;
    omit?: Prisma.DraftPickTradedOmit<ExtArgs> | null;
    include?: Prisma.DraftPickTradedInclude<ExtArgs> | null;
    where?: Prisma.DraftPickTradedWhereInput;
    orderBy?: Prisma.DraftPickTradedOrderByWithRelationInput | Prisma.DraftPickTradedOrderByWithRelationInput[];
    cursor?: Prisma.DraftPickTradedWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DraftPickTradedScalarFieldEnum | Prisma.DraftPickTradedScalarFieldEnum[];
};
export type DraftPickTradedFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DraftPickTradedSelect<ExtArgs> | null;
    omit?: Prisma.DraftPickTradedOmit<ExtArgs> | null;
    include?: Prisma.DraftPickTradedInclude<ExtArgs> | null;
    where?: Prisma.DraftPickTradedWhereInput;
    orderBy?: Prisma.DraftPickTradedOrderByWithRelationInput | Prisma.DraftPickTradedOrderByWithRelationInput[];
    cursor?: Prisma.DraftPickTradedWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DraftPickTradedScalarFieldEnum | Prisma.DraftPickTradedScalarFieldEnum[];
};
export type DraftPickTradedCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DraftPickTradedSelect<ExtArgs> | null;
    omit?: Prisma.DraftPickTradedOmit<ExtArgs> | null;
    include?: Prisma.DraftPickTradedInclude<ExtArgs> | null;
    data?: Prisma.XOR<Prisma.DraftPickTradedCreateInput, Prisma.DraftPickTradedUncheckedCreateInput>;
};
export type DraftPickTradedCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.DraftPickTradedCreateManyInput | Prisma.DraftPickTradedCreateManyInput[];
    skipDuplicates?: boolean;
};
export type DraftPickTradedCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DraftPickTradedSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.DraftPickTradedOmit<ExtArgs> | null;
    data: Prisma.DraftPickTradedCreateManyInput | Prisma.DraftPickTradedCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.DraftPickTradedIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type DraftPickTradedUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DraftPickTradedSelect<ExtArgs> | null;
    omit?: Prisma.DraftPickTradedOmit<ExtArgs> | null;
    include?: Prisma.DraftPickTradedInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DraftPickTradedUpdateInput, Prisma.DraftPickTradedUncheckedUpdateInput>;
    where: Prisma.DraftPickTradedWhereUniqueInput;
};
export type DraftPickTradedUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.DraftPickTradedUpdateManyMutationInput, Prisma.DraftPickTradedUncheckedUpdateManyInput>;
    where?: Prisma.DraftPickTradedWhereInput;
    limit?: number;
};
export type DraftPickTradedUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DraftPickTradedSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.DraftPickTradedOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DraftPickTradedUpdateManyMutationInput, Prisma.DraftPickTradedUncheckedUpdateManyInput>;
    where?: Prisma.DraftPickTradedWhereInput;
    limit?: number;
    include?: Prisma.DraftPickTradedIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type DraftPickTradedUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DraftPickTradedSelect<ExtArgs> | null;
    omit?: Prisma.DraftPickTradedOmit<ExtArgs> | null;
    include?: Prisma.DraftPickTradedInclude<ExtArgs> | null;
    where: Prisma.DraftPickTradedWhereUniqueInput;
    create: Prisma.XOR<Prisma.DraftPickTradedCreateInput, Prisma.DraftPickTradedUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.DraftPickTradedUpdateInput, Prisma.DraftPickTradedUncheckedUpdateInput>;
};
export type DraftPickTradedDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DraftPickTradedSelect<ExtArgs> | null;
    omit?: Prisma.DraftPickTradedOmit<ExtArgs> | null;
    include?: Prisma.DraftPickTradedInclude<ExtArgs> | null;
    where: Prisma.DraftPickTradedWhereUniqueInput;
};
export type DraftPickTradedDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DraftPickTradedWhereInput;
    limit?: number;
};
export type DraftPickTraded$leagueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyLeagueSelect<ExtArgs> | null;
    omit?: Prisma.FantasyLeagueOmit<ExtArgs> | null;
    include?: Prisma.FantasyLeagueInclude<ExtArgs> | null;
    where?: Prisma.FantasyLeagueWhereInput;
};
export type DraftPickTraded$originalTeamArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTeamSelect<ExtArgs> | null;
    omit?: Prisma.FantasyTeamOmit<ExtArgs> | null;
    include?: Prisma.FantasyTeamInclude<ExtArgs> | null;
    where?: Prisma.FantasyTeamWhereInput;
};
export type DraftPickTraded$currentOwnerArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTeamSelect<ExtArgs> | null;
    omit?: Prisma.FantasyTeamOmit<ExtArgs> | null;
    include?: Prisma.FantasyTeamInclude<ExtArgs> | null;
    where?: Prisma.FantasyTeamWhereInput;
};
export type DraftPickTradedDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DraftPickTradedSelect<ExtArgs> | null;
    omit?: Prisma.DraftPickTradedOmit<ExtArgs> | null;
    include?: Prisma.DraftPickTradedInclude<ExtArgs> | null;
};
export {};
