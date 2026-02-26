import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type FantasyTeamModel = runtime.Types.Result.DefaultSelection<Prisma.$FantasyTeamPayload>;
export type AggregateFantasyTeam = {
    _count: FantasyTeamCountAggregateOutputType | null;
    _min: FantasyTeamMinAggregateOutputType | null;
    _max: FantasyTeamMaxAggregateOutputType | null;
};
export type FantasyTeamMinAggregateOutputType = {
    teamId: string | null;
    leagueId: string | null;
    yahooTeamId: string | null;
    teamName: string | null;
};
export type FantasyTeamMaxAggregateOutputType = {
    teamId: string | null;
    leagueId: string | null;
    yahooTeamId: string | null;
    teamName: string | null;
};
export type FantasyTeamCountAggregateOutputType = {
    teamId: number;
    leagueId: number;
    yahooTeamId: number;
    teamName: number;
    _all: number;
};
export type FantasyTeamMinAggregateInputType = {
    teamId?: true;
    leagueId?: true;
    yahooTeamId?: true;
    teamName?: true;
};
export type FantasyTeamMaxAggregateInputType = {
    teamId?: true;
    leagueId?: true;
    yahooTeamId?: true;
    teamName?: true;
};
export type FantasyTeamCountAggregateInputType = {
    teamId?: true;
    leagueId?: true;
    yahooTeamId?: true;
    teamName?: true;
    _all?: true;
};
export type FantasyTeamAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyTeamWhereInput;
    orderBy?: Prisma.FantasyTeamOrderByWithRelationInput | Prisma.FantasyTeamOrderByWithRelationInput[];
    cursor?: Prisma.FantasyTeamWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | FantasyTeamCountAggregateInputType;
    _min?: FantasyTeamMinAggregateInputType;
    _max?: FantasyTeamMaxAggregateInputType;
};
export type GetFantasyTeamAggregateType<T extends FantasyTeamAggregateArgs> = {
    [P in keyof T & keyof AggregateFantasyTeam]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateFantasyTeam[P]> : Prisma.GetScalarType<T[P], AggregateFantasyTeam[P]>;
};
export type FantasyTeamGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyTeamWhereInput;
    orderBy?: Prisma.FantasyTeamOrderByWithAggregationInput | Prisma.FantasyTeamOrderByWithAggregationInput[];
    by: Prisma.FantasyTeamScalarFieldEnum[] | Prisma.FantasyTeamScalarFieldEnum;
    having?: Prisma.FantasyTeamScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: FantasyTeamCountAggregateInputType | true;
    _min?: FantasyTeamMinAggregateInputType;
    _max?: FantasyTeamMaxAggregateInputType;
};
export type FantasyTeamGroupByOutputType = {
    teamId: string;
    leagueId: string | null;
    yahooTeamId: string | null;
    teamName: string | null;
    _count: FantasyTeamCountAggregateOutputType | null;
    _min: FantasyTeamMinAggregateOutputType | null;
    _max: FantasyTeamMaxAggregateOutputType | null;
};
type GetFantasyTeamGroupByPayload<T extends FantasyTeamGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<FantasyTeamGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof FantasyTeamGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], FantasyTeamGroupByOutputType[P]> : Prisma.GetScalarType<T[P], FantasyTeamGroupByOutputType[P]>;
}>>;
export type FantasyTeamWhereInput = {
    AND?: Prisma.FantasyTeamWhereInput | Prisma.FantasyTeamWhereInput[];
    OR?: Prisma.FantasyTeamWhereInput[];
    NOT?: Prisma.FantasyTeamWhereInput | Prisma.FantasyTeamWhereInput[];
    teamId?: Prisma.UuidFilter<"FantasyTeam"> | string;
    leagueId?: Prisma.UuidNullableFilter<"FantasyTeam"> | string | null;
    yahooTeamId?: Prisma.StringNullableFilter<"FantasyTeam"> | string | null;
    teamName?: Prisma.StringNullableFilter<"FantasyTeam"> | string | null;
    league?: Prisma.XOR<Prisma.FantasyLeagueNullableScalarRelationFilter, Prisma.FantasyLeagueWhereInput> | null;
    rosters?: Prisma.FantasyRosterListRelationFilter;
    matchupsA?: Prisma.FantasyMatchupListRelationFilter;
    matchupsB?: Prisma.FantasyMatchupListRelationFilter;
    transactions?: Prisma.FantasyTransactionListRelationFilter;
    draftResults?: Prisma.FantasyDraftResultListRelationFilter;
    waiverPriority?: Prisma.XOR<Prisma.WaiverPriorityNullableScalarRelationFilter, Prisma.WaiverPriorityWhereInput> | null;
    originalPicks?: Prisma.DraftPickTradedListRelationFilter;
    currentPicks?: Prisma.DraftPickTradedListRelationFilter;
    keeperAssignments?: Prisma.KeeperAssignmentListRelationFilter;
    simulations?: Prisma.MatchupSimulationListRelationFilter;
};
export type FantasyTeamOrderByWithRelationInput = {
    teamId?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrderInput | Prisma.SortOrder;
    yahooTeamId?: Prisma.SortOrderInput | Prisma.SortOrder;
    teamName?: Prisma.SortOrderInput | Prisma.SortOrder;
    league?: Prisma.FantasyLeagueOrderByWithRelationInput;
    rosters?: Prisma.FantasyRosterOrderByRelationAggregateInput;
    matchupsA?: Prisma.FantasyMatchupOrderByRelationAggregateInput;
    matchupsB?: Prisma.FantasyMatchupOrderByRelationAggregateInput;
    transactions?: Prisma.FantasyTransactionOrderByRelationAggregateInput;
    draftResults?: Prisma.FantasyDraftResultOrderByRelationAggregateInput;
    waiverPriority?: Prisma.WaiverPriorityOrderByWithRelationInput;
    originalPicks?: Prisma.DraftPickTradedOrderByRelationAggregateInput;
    currentPicks?: Prisma.DraftPickTradedOrderByRelationAggregateInput;
    keeperAssignments?: Prisma.KeeperAssignmentOrderByRelationAggregateInput;
    simulations?: Prisma.MatchupSimulationOrderByRelationAggregateInput;
};
export type FantasyTeamWhereUniqueInput = Prisma.AtLeast<{
    teamId?: string;
    AND?: Prisma.FantasyTeamWhereInput | Prisma.FantasyTeamWhereInput[];
    OR?: Prisma.FantasyTeamWhereInput[];
    NOT?: Prisma.FantasyTeamWhereInput | Prisma.FantasyTeamWhereInput[];
    leagueId?: Prisma.UuidNullableFilter<"FantasyTeam"> | string | null;
    yahooTeamId?: Prisma.StringNullableFilter<"FantasyTeam"> | string | null;
    teamName?: Prisma.StringNullableFilter<"FantasyTeam"> | string | null;
    league?: Prisma.XOR<Prisma.FantasyLeagueNullableScalarRelationFilter, Prisma.FantasyLeagueWhereInput> | null;
    rosters?: Prisma.FantasyRosterListRelationFilter;
    matchupsA?: Prisma.FantasyMatchupListRelationFilter;
    matchupsB?: Prisma.FantasyMatchupListRelationFilter;
    transactions?: Prisma.FantasyTransactionListRelationFilter;
    draftResults?: Prisma.FantasyDraftResultListRelationFilter;
    waiverPriority?: Prisma.XOR<Prisma.WaiverPriorityNullableScalarRelationFilter, Prisma.WaiverPriorityWhereInput> | null;
    originalPicks?: Prisma.DraftPickTradedListRelationFilter;
    currentPicks?: Prisma.DraftPickTradedListRelationFilter;
    keeperAssignments?: Prisma.KeeperAssignmentListRelationFilter;
    simulations?: Prisma.MatchupSimulationListRelationFilter;
}, "teamId">;
export type FantasyTeamOrderByWithAggregationInput = {
    teamId?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrderInput | Prisma.SortOrder;
    yahooTeamId?: Prisma.SortOrderInput | Prisma.SortOrder;
    teamName?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.FantasyTeamCountOrderByAggregateInput;
    _max?: Prisma.FantasyTeamMaxOrderByAggregateInput;
    _min?: Prisma.FantasyTeamMinOrderByAggregateInput;
};
export type FantasyTeamScalarWhereWithAggregatesInput = {
    AND?: Prisma.FantasyTeamScalarWhereWithAggregatesInput | Prisma.FantasyTeamScalarWhereWithAggregatesInput[];
    OR?: Prisma.FantasyTeamScalarWhereWithAggregatesInput[];
    NOT?: Prisma.FantasyTeamScalarWhereWithAggregatesInput | Prisma.FantasyTeamScalarWhereWithAggregatesInput[];
    teamId?: Prisma.UuidWithAggregatesFilter<"FantasyTeam"> | string;
    leagueId?: Prisma.UuidNullableWithAggregatesFilter<"FantasyTeam"> | string | null;
    yahooTeamId?: Prisma.StringNullableWithAggregatesFilter<"FantasyTeam"> | string | null;
    teamName?: Prisma.StringNullableWithAggregatesFilter<"FantasyTeam"> | string | null;
};
export type FantasyTeamCreateInput = {
    teamId?: string;
    yahooTeamId?: string | null;
    teamName?: string | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutTeamsInput;
    rosters?: Prisma.FantasyRosterCreateNestedManyWithoutTeamInput;
    matchupsA?: Prisma.FantasyMatchupCreateNestedManyWithoutTeamARefInput;
    matchupsB?: Prisma.FantasyMatchupCreateNestedManyWithoutTeamBRefInput;
    transactions?: Prisma.FantasyTransactionCreateNestedManyWithoutTeamInput;
    draftResults?: Prisma.FantasyDraftResultCreateNestedManyWithoutTeamInput;
    waiverPriority?: Prisma.WaiverPriorityCreateNestedOneWithoutTeamInput;
    originalPicks?: Prisma.DraftPickTradedCreateNestedManyWithoutOriginalTeamInput;
    currentPicks?: Prisma.DraftPickTradedCreateNestedManyWithoutCurrentOwnerInput;
    keeperAssignments?: Prisma.KeeperAssignmentCreateNestedManyWithoutTeamInput;
    simulations?: Prisma.MatchupSimulationCreateNestedManyWithoutTeamInput;
};
export type FantasyTeamUncheckedCreateInput = {
    teamId?: string;
    leagueId?: string | null;
    yahooTeamId?: string | null;
    teamName?: string | null;
    rosters?: Prisma.FantasyRosterUncheckedCreateNestedManyWithoutTeamInput;
    matchupsA?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutTeamARefInput;
    matchupsB?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutTeamBRefInput;
    transactions?: Prisma.FantasyTransactionUncheckedCreateNestedManyWithoutTeamInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedCreateNestedManyWithoutTeamInput;
    waiverPriority?: Prisma.WaiverPriorityUncheckedCreateNestedOneWithoutTeamInput;
    originalPicks?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutOriginalTeamInput;
    currentPicks?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutCurrentOwnerInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedCreateNestedManyWithoutTeamInput;
    simulations?: Prisma.MatchupSimulationUncheckedCreateNestedManyWithoutTeamInput;
};
export type FantasyTeamUpdateInput = {
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutTeamsNestedInput;
    rosters?: Prisma.FantasyRosterUpdateManyWithoutTeamNestedInput;
    matchupsA?: Prisma.FantasyMatchupUpdateManyWithoutTeamARefNestedInput;
    matchupsB?: Prisma.FantasyMatchupUpdateManyWithoutTeamBRefNestedInput;
    transactions?: Prisma.FantasyTransactionUpdateManyWithoutTeamNestedInput;
    draftResults?: Prisma.FantasyDraftResultUpdateManyWithoutTeamNestedInput;
    waiverPriority?: Prisma.WaiverPriorityUpdateOneWithoutTeamNestedInput;
    originalPicks?: Prisma.DraftPickTradedUpdateManyWithoutOriginalTeamNestedInput;
    currentPicks?: Prisma.DraftPickTradedUpdateManyWithoutCurrentOwnerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUpdateManyWithoutTeamNestedInput;
    simulations?: Prisma.MatchupSimulationUpdateManyWithoutTeamNestedInput;
};
export type FantasyTeamUncheckedUpdateInput = {
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    yahooTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rosters?: Prisma.FantasyRosterUncheckedUpdateManyWithoutTeamNestedInput;
    matchupsA?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutTeamARefNestedInput;
    matchupsB?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutTeamBRefNestedInput;
    transactions?: Prisma.FantasyTransactionUncheckedUpdateManyWithoutTeamNestedInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedUpdateManyWithoutTeamNestedInput;
    waiverPriority?: Prisma.WaiverPriorityUncheckedUpdateOneWithoutTeamNestedInput;
    originalPicks?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutOriginalTeamNestedInput;
    currentPicks?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutCurrentOwnerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedUpdateManyWithoutTeamNestedInput;
    simulations?: Prisma.MatchupSimulationUncheckedUpdateManyWithoutTeamNestedInput;
};
export type FantasyTeamCreateManyInput = {
    teamId?: string;
    leagueId?: string | null;
    yahooTeamId?: string | null;
    teamName?: string | null;
};
export type FantasyTeamUpdateManyMutationInput = {
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type FantasyTeamUncheckedUpdateManyInput = {
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    yahooTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type FantasyTeamListRelationFilter = {
    every?: Prisma.FantasyTeamWhereInput;
    some?: Prisma.FantasyTeamWhereInput;
    none?: Prisma.FantasyTeamWhereInput;
};
export type FantasyTeamOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type FantasyTeamCountOrderByAggregateInput = {
    teamId?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrder;
    yahooTeamId?: Prisma.SortOrder;
    teamName?: Prisma.SortOrder;
};
export type FantasyTeamMaxOrderByAggregateInput = {
    teamId?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrder;
    yahooTeamId?: Prisma.SortOrder;
    teamName?: Prisma.SortOrder;
};
export type FantasyTeamMinOrderByAggregateInput = {
    teamId?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrder;
    yahooTeamId?: Prisma.SortOrder;
    teamName?: Prisma.SortOrder;
};
export type FantasyTeamNullableScalarRelationFilter = {
    is?: Prisma.FantasyTeamWhereInput | null;
    isNot?: Prisma.FantasyTeamWhereInput | null;
};
export type FantasyTeamScalarRelationFilter = {
    is?: Prisma.FantasyTeamWhereInput;
    isNot?: Prisma.FantasyTeamWhereInput;
};
export type FantasyTeamCreateNestedManyWithoutLeagueInput = {
    create?: Prisma.XOR<Prisma.FantasyTeamCreateWithoutLeagueInput, Prisma.FantasyTeamUncheckedCreateWithoutLeagueInput> | Prisma.FantasyTeamCreateWithoutLeagueInput[] | Prisma.FantasyTeamUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.FantasyTeamCreateOrConnectWithoutLeagueInput | Prisma.FantasyTeamCreateOrConnectWithoutLeagueInput[];
    createMany?: Prisma.FantasyTeamCreateManyLeagueInputEnvelope;
    connect?: Prisma.FantasyTeamWhereUniqueInput | Prisma.FantasyTeamWhereUniqueInput[];
};
export type FantasyTeamUncheckedCreateNestedManyWithoutLeagueInput = {
    create?: Prisma.XOR<Prisma.FantasyTeamCreateWithoutLeagueInput, Prisma.FantasyTeamUncheckedCreateWithoutLeagueInput> | Prisma.FantasyTeamCreateWithoutLeagueInput[] | Prisma.FantasyTeamUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.FantasyTeamCreateOrConnectWithoutLeagueInput | Prisma.FantasyTeamCreateOrConnectWithoutLeagueInput[];
    createMany?: Prisma.FantasyTeamCreateManyLeagueInputEnvelope;
    connect?: Prisma.FantasyTeamWhereUniqueInput | Prisma.FantasyTeamWhereUniqueInput[];
};
export type FantasyTeamUpdateManyWithoutLeagueNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyTeamCreateWithoutLeagueInput, Prisma.FantasyTeamUncheckedCreateWithoutLeagueInput> | Prisma.FantasyTeamCreateWithoutLeagueInput[] | Prisma.FantasyTeamUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.FantasyTeamCreateOrConnectWithoutLeagueInput | Prisma.FantasyTeamCreateOrConnectWithoutLeagueInput[];
    upsert?: Prisma.FantasyTeamUpsertWithWhereUniqueWithoutLeagueInput | Prisma.FantasyTeamUpsertWithWhereUniqueWithoutLeagueInput[];
    createMany?: Prisma.FantasyTeamCreateManyLeagueInputEnvelope;
    set?: Prisma.FantasyTeamWhereUniqueInput | Prisma.FantasyTeamWhereUniqueInput[];
    disconnect?: Prisma.FantasyTeamWhereUniqueInput | Prisma.FantasyTeamWhereUniqueInput[];
    delete?: Prisma.FantasyTeamWhereUniqueInput | Prisma.FantasyTeamWhereUniqueInput[];
    connect?: Prisma.FantasyTeamWhereUniqueInput | Prisma.FantasyTeamWhereUniqueInput[];
    update?: Prisma.FantasyTeamUpdateWithWhereUniqueWithoutLeagueInput | Prisma.FantasyTeamUpdateWithWhereUniqueWithoutLeagueInput[];
    updateMany?: Prisma.FantasyTeamUpdateManyWithWhereWithoutLeagueInput | Prisma.FantasyTeamUpdateManyWithWhereWithoutLeagueInput[];
    deleteMany?: Prisma.FantasyTeamScalarWhereInput | Prisma.FantasyTeamScalarWhereInput[];
};
export type FantasyTeamUncheckedUpdateManyWithoutLeagueNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyTeamCreateWithoutLeagueInput, Prisma.FantasyTeamUncheckedCreateWithoutLeagueInput> | Prisma.FantasyTeamCreateWithoutLeagueInput[] | Prisma.FantasyTeamUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.FantasyTeamCreateOrConnectWithoutLeagueInput | Prisma.FantasyTeamCreateOrConnectWithoutLeagueInput[];
    upsert?: Prisma.FantasyTeamUpsertWithWhereUniqueWithoutLeagueInput | Prisma.FantasyTeamUpsertWithWhereUniqueWithoutLeagueInput[];
    createMany?: Prisma.FantasyTeamCreateManyLeagueInputEnvelope;
    set?: Prisma.FantasyTeamWhereUniqueInput | Prisma.FantasyTeamWhereUniqueInput[];
    disconnect?: Prisma.FantasyTeamWhereUniqueInput | Prisma.FantasyTeamWhereUniqueInput[];
    delete?: Prisma.FantasyTeamWhereUniqueInput | Prisma.FantasyTeamWhereUniqueInput[];
    connect?: Prisma.FantasyTeamWhereUniqueInput | Prisma.FantasyTeamWhereUniqueInput[];
    update?: Prisma.FantasyTeamUpdateWithWhereUniqueWithoutLeagueInput | Prisma.FantasyTeamUpdateWithWhereUniqueWithoutLeagueInput[];
    updateMany?: Prisma.FantasyTeamUpdateManyWithWhereWithoutLeagueInput | Prisma.FantasyTeamUpdateManyWithWhereWithoutLeagueInput[];
    deleteMany?: Prisma.FantasyTeamScalarWhereInput | Prisma.FantasyTeamScalarWhereInput[];
};
export type FantasyTeamCreateNestedOneWithoutRostersInput = {
    create?: Prisma.XOR<Prisma.FantasyTeamCreateWithoutRostersInput, Prisma.FantasyTeamUncheckedCreateWithoutRostersInput>;
    connectOrCreate?: Prisma.FantasyTeamCreateOrConnectWithoutRostersInput;
    connect?: Prisma.FantasyTeamWhereUniqueInput;
};
export type FantasyTeamUpdateOneWithoutRostersNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyTeamCreateWithoutRostersInput, Prisma.FantasyTeamUncheckedCreateWithoutRostersInput>;
    connectOrCreate?: Prisma.FantasyTeamCreateOrConnectWithoutRostersInput;
    upsert?: Prisma.FantasyTeamUpsertWithoutRostersInput;
    disconnect?: Prisma.FantasyTeamWhereInput | boolean;
    delete?: Prisma.FantasyTeamWhereInput | boolean;
    connect?: Prisma.FantasyTeamWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FantasyTeamUpdateToOneWithWhereWithoutRostersInput, Prisma.FantasyTeamUpdateWithoutRostersInput>, Prisma.FantasyTeamUncheckedUpdateWithoutRostersInput>;
};
export type FantasyTeamCreateNestedOneWithoutMatchupsAInput = {
    create?: Prisma.XOR<Prisma.FantasyTeamCreateWithoutMatchupsAInput, Prisma.FantasyTeamUncheckedCreateWithoutMatchupsAInput>;
    connectOrCreate?: Prisma.FantasyTeamCreateOrConnectWithoutMatchupsAInput;
    connect?: Prisma.FantasyTeamWhereUniqueInput;
};
export type FantasyTeamCreateNestedOneWithoutMatchupsBInput = {
    create?: Prisma.XOR<Prisma.FantasyTeamCreateWithoutMatchupsBInput, Prisma.FantasyTeamUncheckedCreateWithoutMatchupsBInput>;
    connectOrCreate?: Prisma.FantasyTeamCreateOrConnectWithoutMatchupsBInput;
    connect?: Prisma.FantasyTeamWhereUniqueInput;
};
export type FantasyTeamUpdateOneWithoutMatchupsANestedInput = {
    create?: Prisma.XOR<Prisma.FantasyTeamCreateWithoutMatchupsAInput, Prisma.FantasyTeamUncheckedCreateWithoutMatchupsAInput>;
    connectOrCreate?: Prisma.FantasyTeamCreateOrConnectWithoutMatchupsAInput;
    upsert?: Prisma.FantasyTeamUpsertWithoutMatchupsAInput;
    disconnect?: Prisma.FantasyTeamWhereInput | boolean;
    delete?: Prisma.FantasyTeamWhereInput | boolean;
    connect?: Prisma.FantasyTeamWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FantasyTeamUpdateToOneWithWhereWithoutMatchupsAInput, Prisma.FantasyTeamUpdateWithoutMatchupsAInput>, Prisma.FantasyTeamUncheckedUpdateWithoutMatchupsAInput>;
};
export type FantasyTeamUpdateOneWithoutMatchupsBNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyTeamCreateWithoutMatchupsBInput, Prisma.FantasyTeamUncheckedCreateWithoutMatchupsBInput>;
    connectOrCreate?: Prisma.FantasyTeamCreateOrConnectWithoutMatchupsBInput;
    upsert?: Prisma.FantasyTeamUpsertWithoutMatchupsBInput;
    disconnect?: Prisma.FantasyTeamWhereInput | boolean;
    delete?: Prisma.FantasyTeamWhereInput | boolean;
    connect?: Prisma.FantasyTeamWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FantasyTeamUpdateToOneWithWhereWithoutMatchupsBInput, Prisma.FantasyTeamUpdateWithoutMatchupsBInput>, Prisma.FantasyTeamUncheckedUpdateWithoutMatchupsBInput>;
};
export type FantasyTeamCreateNestedOneWithoutTransactionsInput = {
    create?: Prisma.XOR<Prisma.FantasyTeamCreateWithoutTransactionsInput, Prisma.FantasyTeamUncheckedCreateWithoutTransactionsInput>;
    connectOrCreate?: Prisma.FantasyTeamCreateOrConnectWithoutTransactionsInput;
    connect?: Prisma.FantasyTeamWhereUniqueInput;
};
export type FantasyTeamUpdateOneWithoutTransactionsNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyTeamCreateWithoutTransactionsInput, Prisma.FantasyTeamUncheckedCreateWithoutTransactionsInput>;
    connectOrCreate?: Prisma.FantasyTeamCreateOrConnectWithoutTransactionsInput;
    upsert?: Prisma.FantasyTeamUpsertWithoutTransactionsInput;
    disconnect?: Prisma.FantasyTeamWhereInput | boolean;
    delete?: Prisma.FantasyTeamWhereInput | boolean;
    connect?: Prisma.FantasyTeamWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FantasyTeamUpdateToOneWithWhereWithoutTransactionsInput, Prisma.FantasyTeamUpdateWithoutTransactionsInput>, Prisma.FantasyTeamUncheckedUpdateWithoutTransactionsInput>;
};
export type FantasyTeamCreateNestedOneWithoutWaiverPriorityInput = {
    create?: Prisma.XOR<Prisma.FantasyTeamCreateWithoutWaiverPriorityInput, Prisma.FantasyTeamUncheckedCreateWithoutWaiverPriorityInput>;
    connectOrCreate?: Prisma.FantasyTeamCreateOrConnectWithoutWaiverPriorityInput;
    connect?: Prisma.FantasyTeamWhereUniqueInput;
};
export type FantasyTeamUpdateOneRequiredWithoutWaiverPriorityNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyTeamCreateWithoutWaiverPriorityInput, Prisma.FantasyTeamUncheckedCreateWithoutWaiverPriorityInput>;
    connectOrCreate?: Prisma.FantasyTeamCreateOrConnectWithoutWaiverPriorityInput;
    upsert?: Prisma.FantasyTeamUpsertWithoutWaiverPriorityInput;
    connect?: Prisma.FantasyTeamWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FantasyTeamUpdateToOneWithWhereWithoutWaiverPriorityInput, Prisma.FantasyTeamUpdateWithoutWaiverPriorityInput>, Prisma.FantasyTeamUncheckedUpdateWithoutWaiverPriorityInput>;
};
export type FantasyTeamCreateNestedOneWithoutDraftResultsInput = {
    create?: Prisma.XOR<Prisma.FantasyTeamCreateWithoutDraftResultsInput, Prisma.FantasyTeamUncheckedCreateWithoutDraftResultsInput>;
    connectOrCreate?: Prisma.FantasyTeamCreateOrConnectWithoutDraftResultsInput;
    connect?: Prisma.FantasyTeamWhereUniqueInput;
};
export type FantasyTeamUpdateOneWithoutDraftResultsNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyTeamCreateWithoutDraftResultsInput, Prisma.FantasyTeamUncheckedCreateWithoutDraftResultsInput>;
    connectOrCreate?: Prisma.FantasyTeamCreateOrConnectWithoutDraftResultsInput;
    upsert?: Prisma.FantasyTeamUpsertWithoutDraftResultsInput;
    disconnect?: Prisma.FantasyTeamWhereInput | boolean;
    delete?: Prisma.FantasyTeamWhereInput | boolean;
    connect?: Prisma.FantasyTeamWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FantasyTeamUpdateToOneWithWhereWithoutDraftResultsInput, Prisma.FantasyTeamUpdateWithoutDraftResultsInput>, Prisma.FantasyTeamUncheckedUpdateWithoutDraftResultsInput>;
};
export type FantasyTeamCreateNestedOneWithoutOriginalPicksInput = {
    create?: Prisma.XOR<Prisma.FantasyTeamCreateWithoutOriginalPicksInput, Prisma.FantasyTeamUncheckedCreateWithoutOriginalPicksInput>;
    connectOrCreate?: Prisma.FantasyTeamCreateOrConnectWithoutOriginalPicksInput;
    connect?: Prisma.FantasyTeamWhereUniqueInput;
};
export type FantasyTeamCreateNestedOneWithoutCurrentPicksInput = {
    create?: Prisma.XOR<Prisma.FantasyTeamCreateWithoutCurrentPicksInput, Prisma.FantasyTeamUncheckedCreateWithoutCurrentPicksInput>;
    connectOrCreate?: Prisma.FantasyTeamCreateOrConnectWithoutCurrentPicksInput;
    connect?: Prisma.FantasyTeamWhereUniqueInput;
};
export type FantasyTeamUpdateOneWithoutOriginalPicksNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyTeamCreateWithoutOriginalPicksInput, Prisma.FantasyTeamUncheckedCreateWithoutOriginalPicksInput>;
    connectOrCreate?: Prisma.FantasyTeamCreateOrConnectWithoutOriginalPicksInput;
    upsert?: Prisma.FantasyTeamUpsertWithoutOriginalPicksInput;
    disconnect?: Prisma.FantasyTeamWhereInput | boolean;
    delete?: Prisma.FantasyTeamWhereInput | boolean;
    connect?: Prisma.FantasyTeamWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FantasyTeamUpdateToOneWithWhereWithoutOriginalPicksInput, Prisma.FantasyTeamUpdateWithoutOriginalPicksInput>, Prisma.FantasyTeamUncheckedUpdateWithoutOriginalPicksInput>;
};
export type FantasyTeamUpdateOneWithoutCurrentPicksNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyTeamCreateWithoutCurrentPicksInput, Prisma.FantasyTeamUncheckedCreateWithoutCurrentPicksInput>;
    connectOrCreate?: Prisma.FantasyTeamCreateOrConnectWithoutCurrentPicksInput;
    upsert?: Prisma.FantasyTeamUpsertWithoutCurrentPicksInput;
    disconnect?: Prisma.FantasyTeamWhereInput | boolean;
    delete?: Prisma.FantasyTeamWhereInput | boolean;
    connect?: Prisma.FantasyTeamWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FantasyTeamUpdateToOneWithWhereWithoutCurrentPicksInput, Prisma.FantasyTeamUpdateWithoutCurrentPicksInput>, Prisma.FantasyTeamUncheckedUpdateWithoutCurrentPicksInput>;
};
export type FantasyTeamCreateNestedOneWithoutKeeperAssignmentsInput = {
    create?: Prisma.XOR<Prisma.FantasyTeamCreateWithoutKeeperAssignmentsInput, Prisma.FantasyTeamUncheckedCreateWithoutKeeperAssignmentsInput>;
    connectOrCreate?: Prisma.FantasyTeamCreateOrConnectWithoutKeeperAssignmentsInput;
    connect?: Prisma.FantasyTeamWhereUniqueInput;
};
export type FantasyTeamUpdateOneWithoutKeeperAssignmentsNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyTeamCreateWithoutKeeperAssignmentsInput, Prisma.FantasyTeamUncheckedCreateWithoutKeeperAssignmentsInput>;
    connectOrCreate?: Prisma.FantasyTeamCreateOrConnectWithoutKeeperAssignmentsInput;
    upsert?: Prisma.FantasyTeamUpsertWithoutKeeperAssignmentsInput;
    disconnect?: Prisma.FantasyTeamWhereInput | boolean;
    delete?: Prisma.FantasyTeamWhereInput | boolean;
    connect?: Prisma.FantasyTeamWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FantasyTeamUpdateToOneWithWhereWithoutKeeperAssignmentsInput, Prisma.FantasyTeamUpdateWithoutKeeperAssignmentsInput>, Prisma.FantasyTeamUncheckedUpdateWithoutKeeperAssignmentsInput>;
};
export type FantasyTeamCreateNestedOneWithoutSimulationsInput = {
    create?: Prisma.XOR<Prisma.FantasyTeamCreateWithoutSimulationsInput, Prisma.FantasyTeamUncheckedCreateWithoutSimulationsInput>;
    connectOrCreate?: Prisma.FantasyTeamCreateOrConnectWithoutSimulationsInput;
    connect?: Prisma.FantasyTeamWhereUniqueInput;
};
export type FantasyTeamUpdateOneWithoutSimulationsNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyTeamCreateWithoutSimulationsInput, Prisma.FantasyTeamUncheckedCreateWithoutSimulationsInput>;
    connectOrCreate?: Prisma.FantasyTeamCreateOrConnectWithoutSimulationsInput;
    upsert?: Prisma.FantasyTeamUpsertWithoutSimulationsInput;
    disconnect?: Prisma.FantasyTeamWhereInput | boolean;
    delete?: Prisma.FantasyTeamWhereInput | boolean;
    connect?: Prisma.FantasyTeamWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FantasyTeamUpdateToOneWithWhereWithoutSimulationsInput, Prisma.FantasyTeamUpdateWithoutSimulationsInput>, Prisma.FantasyTeamUncheckedUpdateWithoutSimulationsInput>;
};
export type FantasyTeamCreateWithoutLeagueInput = {
    teamId?: string;
    yahooTeamId?: string | null;
    teamName?: string | null;
    rosters?: Prisma.FantasyRosterCreateNestedManyWithoutTeamInput;
    matchupsA?: Prisma.FantasyMatchupCreateNestedManyWithoutTeamARefInput;
    matchupsB?: Prisma.FantasyMatchupCreateNestedManyWithoutTeamBRefInput;
    transactions?: Prisma.FantasyTransactionCreateNestedManyWithoutTeamInput;
    draftResults?: Prisma.FantasyDraftResultCreateNestedManyWithoutTeamInput;
    waiverPriority?: Prisma.WaiverPriorityCreateNestedOneWithoutTeamInput;
    originalPicks?: Prisma.DraftPickTradedCreateNestedManyWithoutOriginalTeamInput;
    currentPicks?: Prisma.DraftPickTradedCreateNestedManyWithoutCurrentOwnerInput;
    keeperAssignments?: Prisma.KeeperAssignmentCreateNestedManyWithoutTeamInput;
    simulations?: Prisma.MatchupSimulationCreateNestedManyWithoutTeamInput;
};
export type FantasyTeamUncheckedCreateWithoutLeagueInput = {
    teamId?: string;
    yahooTeamId?: string | null;
    teamName?: string | null;
    rosters?: Prisma.FantasyRosterUncheckedCreateNestedManyWithoutTeamInput;
    matchupsA?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutTeamARefInput;
    matchupsB?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutTeamBRefInput;
    transactions?: Prisma.FantasyTransactionUncheckedCreateNestedManyWithoutTeamInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedCreateNestedManyWithoutTeamInput;
    waiverPriority?: Prisma.WaiverPriorityUncheckedCreateNestedOneWithoutTeamInput;
    originalPicks?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutOriginalTeamInput;
    currentPicks?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutCurrentOwnerInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedCreateNestedManyWithoutTeamInput;
    simulations?: Prisma.MatchupSimulationUncheckedCreateNestedManyWithoutTeamInput;
};
export type FantasyTeamCreateOrConnectWithoutLeagueInput = {
    where: Prisma.FantasyTeamWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyTeamCreateWithoutLeagueInput, Prisma.FantasyTeamUncheckedCreateWithoutLeagueInput>;
};
export type FantasyTeamCreateManyLeagueInputEnvelope = {
    data: Prisma.FantasyTeamCreateManyLeagueInput | Prisma.FantasyTeamCreateManyLeagueInput[];
    skipDuplicates?: boolean;
};
export type FantasyTeamUpsertWithWhereUniqueWithoutLeagueInput = {
    where: Prisma.FantasyTeamWhereUniqueInput;
    update: Prisma.XOR<Prisma.FantasyTeamUpdateWithoutLeagueInput, Prisma.FantasyTeamUncheckedUpdateWithoutLeagueInput>;
    create: Prisma.XOR<Prisma.FantasyTeamCreateWithoutLeagueInput, Prisma.FantasyTeamUncheckedCreateWithoutLeagueInput>;
};
export type FantasyTeamUpdateWithWhereUniqueWithoutLeagueInput = {
    where: Prisma.FantasyTeamWhereUniqueInput;
    data: Prisma.XOR<Prisma.FantasyTeamUpdateWithoutLeagueInput, Prisma.FantasyTeamUncheckedUpdateWithoutLeagueInput>;
};
export type FantasyTeamUpdateManyWithWhereWithoutLeagueInput = {
    where: Prisma.FantasyTeamScalarWhereInput;
    data: Prisma.XOR<Prisma.FantasyTeamUpdateManyMutationInput, Prisma.FantasyTeamUncheckedUpdateManyWithoutLeagueInput>;
};
export type FantasyTeamScalarWhereInput = {
    AND?: Prisma.FantasyTeamScalarWhereInput | Prisma.FantasyTeamScalarWhereInput[];
    OR?: Prisma.FantasyTeamScalarWhereInput[];
    NOT?: Prisma.FantasyTeamScalarWhereInput | Prisma.FantasyTeamScalarWhereInput[];
    teamId?: Prisma.UuidFilter<"FantasyTeam"> | string;
    leagueId?: Prisma.UuidNullableFilter<"FantasyTeam"> | string | null;
    yahooTeamId?: Prisma.StringNullableFilter<"FantasyTeam"> | string | null;
    teamName?: Prisma.StringNullableFilter<"FantasyTeam"> | string | null;
};
export type FantasyTeamCreateWithoutRostersInput = {
    teamId?: string;
    yahooTeamId?: string | null;
    teamName?: string | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutTeamsInput;
    matchupsA?: Prisma.FantasyMatchupCreateNestedManyWithoutTeamARefInput;
    matchupsB?: Prisma.FantasyMatchupCreateNestedManyWithoutTeamBRefInput;
    transactions?: Prisma.FantasyTransactionCreateNestedManyWithoutTeamInput;
    draftResults?: Prisma.FantasyDraftResultCreateNestedManyWithoutTeamInput;
    waiverPriority?: Prisma.WaiverPriorityCreateNestedOneWithoutTeamInput;
    originalPicks?: Prisma.DraftPickTradedCreateNestedManyWithoutOriginalTeamInput;
    currentPicks?: Prisma.DraftPickTradedCreateNestedManyWithoutCurrentOwnerInput;
    keeperAssignments?: Prisma.KeeperAssignmentCreateNestedManyWithoutTeamInput;
    simulations?: Prisma.MatchupSimulationCreateNestedManyWithoutTeamInput;
};
export type FantasyTeamUncheckedCreateWithoutRostersInput = {
    teamId?: string;
    leagueId?: string | null;
    yahooTeamId?: string | null;
    teamName?: string | null;
    matchupsA?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutTeamARefInput;
    matchupsB?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutTeamBRefInput;
    transactions?: Prisma.FantasyTransactionUncheckedCreateNestedManyWithoutTeamInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedCreateNestedManyWithoutTeamInput;
    waiverPriority?: Prisma.WaiverPriorityUncheckedCreateNestedOneWithoutTeamInput;
    originalPicks?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutOriginalTeamInput;
    currentPicks?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutCurrentOwnerInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedCreateNestedManyWithoutTeamInput;
    simulations?: Prisma.MatchupSimulationUncheckedCreateNestedManyWithoutTeamInput;
};
export type FantasyTeamCreateOrConnectWithoutRostersInput = {
    where: Prisma.FantasyTeamWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyTeamCreateWithoutRostersInput, Prisma.FantasyTeamUncheckedCreateWithoutRostersInput>;
};
export type FantasyTeamUpsertWithoutRostersInput = {
    update: Prisma.XOR<Prisma.FantasyTeamUpdateWithoutRostersInput, Prisma.FantasyTeamUncheckedUpdateWithoutRostersInput>;
    create: Prisma.XOR<Prisma.FantasyTeamCreateWithoutRostersInput, Prisma.FantasyTeamUncheckedCreateWithoutRostersInput>;
    where?: Prisma.FantasyTeamWhereInput;
};
export type FantasyTeamUpdateToOneWithWhereWithoutRostersInput = {
    where?: Prisma.FantasyTeamWhereInput;
    data: Prisma.XOR<Prisma.FantasyTeamUpdateWithoutRostersInput, Prisma.FantasyTeamUncheckedUpdateWithoutRostersInput>;
};
export type FantasyTeamUpdateWithoutRostersInput = {
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutTeamsNestedInput;
    matchupsA?: Prisma.FantasyMatchupUpdateManyWithoutTeamARefNestedInput;
    matchupsB?: Prisma.FantasyMatchupUpdateManyWithoutTeamBRefNestedInput;
    transactions?: Prisma.FantasyTransactionUpdateManyWithoutTeamNestedInput;
    draftResults?: Prisma.FantasyDraftResultUpdateManyWithoutTeamNestedInput;
    waiverPriority?: Prisma.WaiverPriorityUpdateOneWithoutTeamNestedInput;
    originalPicks?: Prisma.DraftPickTradedUpdateManyWithoutOriginalTeamNestedInput;
    currentPicks?: Prisma.DraftPickTradedUpdateManyWithoutCurrentOwnerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUpdateManyWithoutTeamNestedInput;
    simulations?: Prisma.MatchupSimulationUpdateManyWithoutTeamNestedInput;
};
export type FantasyTeamUncheckedUpdateWithoutRostersInput = {
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    yahooTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    matchupsA?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutTeamARefNestedInput;
    matchupsB?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutTeamBRefNestedInput;
    transactions?: Prisma.FantasyTransactionUncheckedUpdateManyWithoutTeamNestedInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedUpdateManyWithoutTeamNestedInput;
    waiverPriority?: Prisma.WaiverPriorityUncheckedUpdateOneWithoutTeamNestedInput;
    originalPicks?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutOriginalTeamNestedInput;
    currentPicks?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutCurrentOwnerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedUpdateManyWithoutTeamNestedInput;
    simulations?: Prisma.MatchupSimulationUncheckedUpdateManyWithoutTeamNestedInput;
};
export type FantasyTeamCreateWithoutMatchupsAInput = {
    teamId?: string;
    yahooTeamId?: string | null;
    teamName?: string | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutTeamsInput;
    rosters?: Prisma.FantasyRosterCreateNestedManyWithoutTeamInput;
    matchupsB?: Prisma.FantasyMatchupCreateNestedManyWithoutTeamBRefInput;
    transactions?: Prisma.FantasyTransactionCreateNestedManyWithoutTeamInput;
    draftResults?: Prisma.FantasyDraftResultCreateNestedManyWithoutTeamInput;
    waiverPriority?: Prisma.WaiverPriorityCreateNestedOneWithoutTeamInput;
    originalPicks?: Prisma.DraftPickTradedCreateNestedManyWithoutOriginalTeamInput;
    currentPicks?: Prisma.DraftPickTradedCreateNestedManyWithoutCurrentOwnerInput;
    keeperAssignments?: Prisma.KeeperAssignmentCreateNestedManyWithoutTeamInput;
    simulations?: Prisma.MatchupSimulationCreateNestedManyWithoutTeamInput;
};
export type FantasyTeamUncheckedCreateWithoutMatchupsAInput = {
    teamId?: string;
    leagueId?: string | null;
    yahooTeamId?: string | null;
    teamName?: string | null;
    rosters?: Prisma.FantasyRosterUncheckedCreateNestedManyWithoutTeamInput;
    matchupsB?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutTeamBRefInput;
    transactions?: Prisma.FantasyTransactionUncheckedCreateNestedManyWithoutTeamInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedCreateNestedManyWithoutTeamInput;
    waiverPriority?: Prisma.WaiverPriorityUncheckedCreateNestedOneWithoutTeamInput;
    originalPicks?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutOriginalTeamInput;
    currentPicks?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutCurrentOwnerInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedCreateNestedManyWithoutTeamInput;
    simulations?: Prisma.MatchupSimulationUncheckedCreateNestedManyWithoutTeamInput;
};
export type FantasyTeamCreateOrConnectWithoutMatchupsAInput = {
    where: Prisma.FantasyTeamWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyTeamCreateWithoutMatchupsAInput, Prisma.FantasyTeamUncheckedCreateWithoutMatchupsAInput>;
};
export type FantasyTeamCreateWithoutMatchupsBInput = {
    teamId?: string;
    yahooTeamId?: string | null;
    teamName?: string | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutTeamsInput;
    rosters?: Prisma.FantasyRosterCreateNestedManyWithoutTeamInput;
    matchupsA?: Prisma.FantasyMatchupCreateNestedManyWithoutTeamARefInput;
    transactions?: Prisma.FantasyTransactionCreateNestedManyWithoutTeamInput;
    draftResults?: Prisma.FantasyDraftResultCreateNestedManyWithoutTeamInput;
    waiverPriority?: Prisma.WaiverPriorityCreateNestedOneWithoutTeamInput;
    originalPicks?: Prisma.DraftPickTradedCreateNestedManyWithoutOriginalTeamInput;
    currentPicks?: Prisma.DraftPickTradedCreateNestedManyWithoutCurrentOwnerInput;
    keeperAssignments?: Prisma.KeeperAssignmentCreateNestedManyWithoutTeamInput;
    simulations?: Prisma.MatchupSimulationCreateNestedManyWithoutTeamInput;
};
export type FantasyTeamUncheckedCreateWithoutMatchupsBInput = {
    teamId?: string;
    leagueId?: string | null;
    yahooTeamId?: string | null;
    teamName?: string | null;
    rosters?: Prisma.FantasyRosterUncheckedCreateNestedManyWithoutTeamInput;
    matchupsA?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutTeamARefInput;
    transactions?: Prisma.FantasyTransactionUncheckedCreateNestedManyWithoutTeamInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedCreateNestedManyWithoutTeamInput;
    waiverPriority?: Prisma.WaiverPriorityUncheckedCreateNestedOneWithoutTeamInput;
    originalPicks?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutOriginalTeamInput;
    currentPicks?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutCurrentOwnerInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedCreateNestedManyWithoutTeamInput;
    simulations?: Prisma.MatchupSimulationUncheckedCreateNestedManyWithoutTeamInput;
};
export type FantasyTeamCreateOrConnectWithoutMatchupsBInput = {
    where: Prisma.FantasyTeamWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyTeamCreateWithoutMatchupsBInput, Prisma.FantasyTeamUncheckedCreateWithoutMatchupsBInput>;
};
export type FantasyTeamUpsertWithoutMatchupsAInput = {
    update: Prisma.XOR<Prisma.FantasyTeamUpdateWithoutMatchupsAInput, Prisma.FantasyTeamUncheckedUpdateWithoutMatchupsAInput>;
    create: Prisma.XOR<Prisma.FantasyTeamCreateWithoutMatchupsAInput, Prisma.FantasyTeamUncheckedCreateWithoutMatchupsAInput>;
    where?: Prisma.FantasyTeamWhereInput;
};
export type FantasyTeamUpdateToOneWithWhereWithoutMatchupsAInput = {
    where?: Prisma.FantasyTeamWhereInput;
    data: Prisma.XOR<Prisma.FantasyTeamUpdateWithoutMatchupsAInput, Prisma.FantasyTeamUncheckedUpdateWithoutMatchupsAInput>;
};
export type FantasyTeamUpdateWithoutMatchupsAInput = {
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutTeamsNestedInput;
    rosters?: Prisma.FantasyRosterUpdateManyWithoutTeamNestedInput;
    matchupsB?: Prisma.FantasyMatchupUpdateManyWithoutTeamBRefNestedInput;
    transactions?: Prisma.FantasyTransactionUpdateManyWithoutTeamNestedInput;
    draftResults?: Prisma.FantasyDraftResultUpdateManyWithoutTeamNestedInput;
    waiverPriority?: Prisma.WaiverPriorityUpdateOneWithoutTeamNestedInput;
    originalPicks?: Prisma.DraftPickTradedUpdateManyWithoutOriginalTeamNestedInput;
    currentPicks?: Prisma.DraftPickTradedUpdateManyWithoutCurrentOwnerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUpdateManyWithoutTeamNestedInput;
    simulations?: Prisma.MatchupSimulationUpdateManyWithoutTeamNestedInput;
};
export type FantasyTeamUncheckedUpdateWithoutMatchupsAInput = {
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    yahooTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rosters?: Prisma.FantasyRosterUncheckedUpdateManyWithoutTeamNestedInput;
    matchupsB?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutTeamBRefNestedInput;
    transactions?: Prisma.FantasyTransactionUncheckedUpdateManyWithoutTeamNestedInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedUpdateManyWithoutTeamNestedInput;
    waiverPriority?: Prisma.WaiverPriorityUncheckedUpdateOneWithoutTeamNestedInput;
    originalPicks?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutOriginalTeamNestedInput;
    currentPicks?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutCurrentOwnerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedUpdateManyWithoutTeamNestedInput;
    simulations?: Prisma.MatchupSimulationUncheckedUpdateManyWithoutTeamNestedInput;
};
export type FantasyTeamUpsertWithoutMatchupsBInput = {
    update: Prisma.XOR<Prisma.FantasyTeamUpdateWithoutMatchupsBInput, Prisma.FantasyTeamUncheckedUpdateWithoutMatchupsBInput>;
    create: Prisma.XOR<Prisma.FantasyTeamCreateWithoutMatchupsBInput, Prisma.FantasyTeamUncheckedCreateWithoutMatchupsBInput>;
    where?: Prisma.FantasyTeamWhereInput;
};
export type FantasyTeamUpdateToOneWithWhereWithoutMatchupsBInput = {
    where?: Prisma.FantasyTeamWhereInput;
    data: Prisma.XOR<Prisma.FantasyTeamUpdateWithoutMatchupsBInput, Prisma.FantasyTeamUncheckedUpdateWithoutMatchupsBInput>;
};
export type FantasyTeamUpdateWithoutMatchupsBInput = {
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutTeamsNestedInput;
    rosters?: Prisma.FantasyRosterUpdateManyWithoutTeamNestedInput;
    matchupsA?: Prisma.FantasyMatchupUpdateManyWithoutTeamARefNestedInput;
    transactions?: Prisma.FantasyTransactionUpdateManyWithoutTeamNestedInput;
    draftResults?: Prisma.FantasyDraftResultUpdateManyWithoutTeamNestedInput;
    waiverPriority?: Prisma.WaiverPriorityUpdateOneWithoutTeamNestedInput;
    originalPicks?: Prisma.DraftPickTradedUpdateManyWithoutOriginalTeamNestedInput;
    currentPicks?: Prisma.DraftPickTradedUpdateManyWithoutCurrentOwnerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUpdateManyWithoutTeamNestedInput;
    simulations?: Prisma.MatchupSimulationUpdateManyWithoutTeamNestedInput;
};
export type FantasyTeamUncheckedUpdateWithoutMatchupsBInput = {
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    yahooTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rosters?: Prisma.FantasyRosterUncheckedUpdateManyWithoutTeamNestedInput;
    matchupsA?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutTeamARefNestedInput;
    transactions?: Prisma.FantasyTransactionUncheckedUpdateManyWithoutTeamNestedInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedUpdateManyWithoutTeamNestedInput;
    waiverPriority?: Prisma.WaiverPriorityUncheckedUpdateOneWithoutTeamNestedInput;
    originalPicks?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutOriginalTeamNestedInput;
    currentPicks?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutCurrentOwnerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedUpdateManyWithoutTeamNestedInput;
    simulations?: Prisma.MatchupSimulationUncheckedUpdateManyWithoutTeamNestedInput;
};
export type FantasyTeamCreateWithoutTransactionsInput = {
    teamId?: string;
    yahooTeamId?: string | null;
    teamName?: string | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutTeamsInput;
    rosters?: Prisma.FantasyRosterCreateNestedManyWithoutTeamInput;
    matchupsA?: Prisma.FantasyMatchupCreateNestedManyWithoutTeamARefInput;
    matchupsB?: Prisma.FantasyMatchupCreateNestedManyWithoutTeamBRefInput;
    draftResults?: Prisma.FantasyDraftResultCreateNestedManyWithoutTeamInput;
    waiverPriority?: Prisma.WaiverPriorityCreateNestedOneWithoutTeamInput;
    originalPicks?: Prisma.DraftPickTradedCreateNestedManyWithoutOriginalTeamInput;
    currentPicks?: Prisma.DraftPickTradedCreateNestedManyWithoutCurrentOwnerInput;
    keeperAssignments?: Prisma.KeeperAssignmentCreateNestedManyWithoutTeamInput;
    simulations?: Prisma.MatchupSimulationCreateNestedManyWithoutTeamInput;
};
export type FantasyTeamUncheckedCreateWithoutTransactionsInput = {
    teamId?: string;
    leagueId?: string | null;
    yahooTeamId?: string | null;
    teamName?: string | null;
    rosters?: Prisma.FantasyRosterUncheckedCreateNestedManyWithoutTeamInput;
    matchupsA?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutTeamARefInput;
    matchupsB?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutTeamBRefInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedCreateNestedManyWithoutTeamInput;
    waiverPriority?: Prisma.WaiverPriorityUncheckedCreateNestedOneWithoutTeamInput;
    originalPicks?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutOriginalTeamInput;
    currentPicks?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutCurrentOwnerInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedCreateNestedManyWithoutTeamInput;
    simulations?: Prisma.MatchupSimulationUncheckedCreateNestedManyWithoutTeamInput;
};
export type FantasyTeamCreateOrConnectWithoutTransactionsInput = {
    where: Prisma.FantasyTeamWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyTeamCreateWithoutTransactionsInput, Prisma.FantasyTeamUncheckedCreateWithoutTransactionsInput>;
};
export type FantasyTeamUpsertWithoutTransactionsInput = {
    update: Prisma.XOR<Prisma.FantasyTeamUpdateWithoutTransactionsInput, Prisma.FantasyTeamUncheckedUpdateWithoutTransactionsInput>;
    create: Prisma.XOR<Prisma.FantasyTeamCreateWithoutTransactionsInput, Prisma.FantasyTeamUncheckedCreateWithoutTransactionsInput>;
    where?: Prisma.FantasyTeamWhereInput;
};
export type FantasyTeamUpdateToOneWithWhereWithoutTransactionsInput = {
    where?: Prisma.FantasyTeamWhereInput;
    data: Prisma.XOR<Prisma.FantasyTeamUpdateWithoutTransactionsInput, Prisma.FantasyTeamUncheckedUpdateWithoutTransactionsInput>;
};
export type FantasyTeamUpdateWithoutTransactionsInput = {
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutTeamsNestedInput;
    rosters?: Prisma.FantasyRosterUpdateManyWithoutTeamNestedInput;
    matchupsA?: Prisma.FantasyMatchupUpdateManyWithoutTeamARefNestedInput;
    matchupsB?: Prisma.FantasyMatchupUpdateManyWithoutTeamBRefNestedInput;
    draftResults?: Prisma.FantasyDraftResultUpdateManyWithoutTeamNestedInput;
    waiverPriority?: Prisma.WaiverPriorityUpdateOneWithoutTeamNestedInput;
    originalPicks?: Prisma.DraftPickTradedUpdateManyWithoutOriginalTeamNestedInput;
    currentPicks?: Prisma.DraftPickTradedUpdateManyWithoutCurrentOwnerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUpdateManyWithoutTeamNestedInput;
    simulations?: Prisma.MatchupSimulationUpdateManyWithoutTeamNestedInput;
};
export type FantasyTeamUncheckedUpdateWithoutTransactionsInput = {
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    yahooTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rosters?: Prisma.FantasyRosterUncheckedUpdateManyWithoutTeamNestedInput;
    matchupsA?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutTeamARefNestedInput;
    matchupsB?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutTeamBRefNestedInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedUpdateManyWithoutTeamNestedInput;
    waiverPriority?: Prisma.WaiverPriorityUncheckedUpdateOneWithoutTeamNestedInput;
    originalPicks?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutOriginalTeamNestedInput;
    currentPicks?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutCurrentOwnerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedUpdateManyWithoutTeamNestedInput;
    simulations?: Prisma.MatchupSimulationUncheckedUpdateManyWithoutTeamNestedInput;
};
export type FantasyTeamCreateWithoutWaiverPriorityInput = {
    teamId?: string;
    yahooTeamId?: string | null;
    teamName?: string | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutTeamsInput;
    rosters?: Prisma.FantasyRosterCreateNestedManyWithoutTeamInput;
    matchupsA?: Prisma.FantasyMatchupCreateNestedManyWithoutTeamARefInput;
    matchupsB?: Prisma.FantasyMatchupCreateNestedManyWithoutTeamBRefInput;
    transactions?: Prisma.FantasyTransactionCreateNestedManyWithoutTeamInput;
    draftResults?: Prisma.FantasyDraftResultCreateNestedManyWithoutTeamInput;
    originalPicks?: Prisma.DraftPickTradedCreateNestedManyWithoutOriginalTeamInput;
    currentPicks?: Prisma.DraftPickTradedCreateNestedManyWithoutCurrentOwnerInput;
    keeperAssignments?: Prisma.KeeperAssignmentCreateNestedManyWithoutTeamInput;
    simulations?: Prisma.MatchupSimulationCreateNestedManyWithoutTeamInput;
};
export type FantasyTeamUncheckedCreateWithoutWaiverPriorityInput = {
    teamId?: string;
    leagueId?: string | null;
    yahooTeamId?: string | null;
    teamName?: string | null;
    rosters?: Prisma.FantasyRosterUncheckedCreateNestedManyWithoutTeamInput;
    matchupsA?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutTeamARefInput;
    matchupsB?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutTeamBRefInput;
    transactions?: Prisma.FantasyTransactionUncheckedCreateNestedManyWithoutTeamInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedCreateNestedManyWithoutTeamInput;
    originalPicks?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutOriginalTeamInput;
    currentPicks?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutCurrentOwnerInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedCreateNestedManyWithoutTeamInput;
    simulations?: Prisma.MatchupSimulationUncheckedCreateNestedManyWithoutTeamInput;
};
export type FantasyTeamCreateOrConnectWithoutWaiverPriorityInput = {
    where: Prisma.FantasyTeamWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyTeamCreateWithoutWaiverPriorityInput, Prisma.FantasyTeamUncheckedCreateWithoutWaiverPriorityInput>;
};
export type FantasyTeamUpsertWithoutWaiverPriorityInput = {
    update: Prisma.XOR<Prisma.FantasyTeamUpdateWithoutWaiverPriorityInput, Prisma.FantasyTeamUncheckedUpdateWithoutWaiverPriorityInput>;
    create: Prisma.XOR<Prisma.FantasyTeamCreateWithoutWaiverPriorityInput, Prisma.FantasyTeamUncheckedCreateWithoutWaiverPriorityInput>;
    where?: Prisma.FantasyTeamWhereInput;
};
export type FantasyTeamUpdateToOneWithWhereWithoutWaiverPriorityInput = {
    where?: Prisma.FantasyTeamWhereInput;
    data: Prisma.XOR<Prisma.FantasyTeamUpdateWithoutWaiverPriorityInput, Prisma.FantasyTeamUncheckedUpdateWithoutWaiverPriorityInput>;
};
export type FantasyTeamUpdateWithoutWaiverPriorityInput = {
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutTeamsNestedInput;
    rosters?: Prisma.FantasyRosterUpdateManyWithoutTeamNestedInput;
    matchupsA?: Prisma.FantasyMatchupUpdateManyWithoutTeamARefNestedInput;
    matchupsB?: Prisma.FantasyMatchupUpdateManyWithoutTeamBRefNestedInput;
    transactions?: Prisma.FantasyTransactionUpdateManyWithoutTeamNestedInput;
    draftResults?: Prisma.FantasyDraftResultUpdateManyWithoutTeamNestedInput;
    originalPicks?: Prisma.DraftPickTradedUpdateManyWithoutOriginalTeamNestedInput;
    currentPicks?: Prisma.DraftPickTradedUpdateManyWithoutCurrentOwnerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUpdateManyWithoutTeamNestedInput;
    simulations?: Prisma.MatchupSimulationUpdateManyWithoutTeamNestedInput;
};
export type FantasyTeamUncheckedUpdateWithoutWaiverPriorityInput = {
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    yahooTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rosters?: Prisma.FantasyRosterUncheckedUpdateManyWithoutTeamNestedInput;
    matchupsA?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutTeamARefNestedInput;
    matchupsB?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutTeamBRefNestedInput;
    transactions?: Prisma.FantasyTransactionUncheckedUpdateManyWithoutTeamNestedInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedUpdateManyWithoutTeamNestedInput;
    originalPicks?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutOriginalTeamNestedInput;
    currentPicks?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutCurrentOwnerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedUpdateManyWithoutTeamNestedInput;
    simulations?: Prisma.MatchupSimulationUncheckedUpdateManyWithoutTeamNestedInput;
};
export type FantasyTeamCreateWithoutDraftResultsInput = {
    teamId?: string;
    yahooTeamId?: string | null;
    teamName?: string | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutTeamsInput;
    rosters?: Prisma.FantasyRosterCreateNestedManyWithoutTeamInput;
    matchupsA?: Prisma.FantasyMatchupCreateNestedManyWithoutTeamARefInput;
    matchupsB?: Prisma.FantasyMatchupCreateNestedManyWithoutTeamBRefInput;
    transactions?: Prisma.FantasyTransactionCreateNestedManyWithoutTeamInput;
    waiverPriority?: Prisma.WaiverPriorityCreateNestedOneWithoutTeamInput;
    originalPicks?: Prisma.DraftPickTradedCreateNestedManyWithoutOriginalTeamInput;
    currentPicks?: Prisma.DraftPickTradedCreateNestedManyWithoutCurrentOwnerInput;
    keeperAssignments?: Prisma.KeeperAssignmentCreateNestedManyWithoutTeamInput;
    simulations?: Prisma.MatchupSimulationCreateNestedManyWithoutTeamInput;
};
export type FantasyTeamUncheckedCreateWithoutDraftResultsInput = {
    teamId?: string;
    leagueId?: string | null;
    yahooTeamId?: string | null;
    teamName?: string | null;
    rosters?: Prisma.FantasyRosterUncheckedCreateNestedManyWithoutTeamInput;
    matchupsA?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutTeamARefInput;
    matchupsB?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutTeamBRefInput;
    transactions?: Prisma.FantasyTransactionUncheckedCreateNestedManyWithoutTeamInput;
    waiverPriority?: Prisma.WaiverPriorityUncheckedCreateNestedOneWithoutTeamInput;
    originalPicks?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutOriginalTeamInput;
    currentPicks?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutCurrentOwnerInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedCreateNestedManyWithoutTeamInput;
    simulations?: Prisma.MatchupSimulationUncheckedCreateNestedManyWithoutTeamInput;
};
export type FantasyTeamCreateOrConnectWithoutDraftResultsInput = {
    where: Prisma.FantasyTeamWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyTeamCreateWithoutDraftResultsInput, Prisma.FantasyTeamUncheckedCreateWithoutDraftResultsInput>;
};
export type FantasyTeamUpsertWithoutDraftResultsInput = {
    update: Prisma.XOR<Prisma.FantasyTeamUpdateWithoutDraftResultsInput, Prisma.FantasyTeamUncheckedUpdateWithoutDraftResultsInput>;
    create: Prisma.XOR<Prisma.FantasyTeamCreateWithoutDraftResultsInput, Prisma.FantasyTeamUncheckedCreateWithoutDraftResultsInput>;
    where?: Prisma.FantasyTeamWhereInput;
};
export type FantasyTeamUpdateToOneWithWhereWithoutDraftResultsInput = {
    where?: Prisma.FantasyTeamWhereInput;
    data: Prisma.XOR<Prisma.FantasyTeamUpdateWithoutDraftResultsInput, Prisma.FantasyTeamUncheckedUpdateWithoutDraftResultsInput>;
};
export type FantasyTeamUpdateWithoutDraftResultsInput = {
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutTeamsNestedInput;
    rosters?: Prisma.FantasyRosterUpdateManyWithoutTeamNestedInput;
    matchupsA?: Prisma.FantasyMatchupUpdateManyWithoutTeamARefNestedInput;
    matchupsB?: Prisma.FantasyMatchupUpdateManyWithoutTeamBRefNestedInput;
    transactions?: Prisma.FantasyTransactionUpdateManyWithoutTeamNestedInput;
    waiverPriority?: Prisma.WaiverPriorityUpdateOneWithoutTeamNestedInput;
    originalPicks?: Prisma.DraftPickTradedUpdateManyWithoutOriginalTeamNestedInput;
    currentPicks?: Prisma.DraftPickTradedUpdateManyWithoutCurrentOwnerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUpdateManyWithoutTeamNestedInput;
    simulations?: Prisma.MatchupSimulationUpdateManyWithoutTeamNestedInput;
};
export type FantasyTeamUncheckedUpdateWithoutDraftResultsInput = {
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    yahooTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rosters?: Prisma.FantasyRosterUncheckedUpdateManyWithoutTeamNestedInput;
    matchupsA?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutTeamARefNestedInput;
    matchupsB?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutTeamBRefNestedInput;
    transactions?: Prisma.FantasyTransactionUncheckedUpdateManyWithoutTeamNestedInput;
    waiverPriority?: Prisma.WaiverPriorityUncheckedUpdateOneWithoutTeamNestedInput;
    originalPicks?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutOriginalTeamNestedInput;
    currentPicks?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutCurrentOwnerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedUpdateManyWithoutTeamNestedInput;
    simulations?: Prisma.MatchupSimulationUncheckedUpdateManyWithoutTeamNestedInput;
};
export type FantasyTeamCreateWithoutOriginalPicksInput = {
    teamId?: string;
    yahooTeamId?: string | null;
    teamName?: string | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutTeamsInput;
    rosters?: Prisma.FantasyRosterCreateNestedManyWithoutTeamInput;
    matchupsA?: Prisma.FantasyMatchupCreateNestedManyWithoutTeamARefInput;
    matchupsB?: Prisma.FantasyMatchupCreateNestedManyWithoutTeamBRefInput;
    transactions?: Prisma.FantasyTransactionCreateNestedManyWithoutTeamInput;
    draftResults?: Prisma.FantasyDraftResultCreateNestedManyWithoutTeamInput;
    waiverPriority?: Prisma.WaiverPriorityCreateNestedOneWithoutTeamInput;
    currentPicks?: Prisma.DraftPickTradedCreateNestedManyWithoutCurrentOwnerInput;
    keeperAssignments?: Prisma.KeeperAssignmentCreateNestedManyWithoutTeamInput;
    simulations?: Prisma.MatchupSimulationCreateNestedManyWithoutTeamInput;
};
export type FantasyTeamUncheckedCreateWithoutOriginalPicksInput = {
    teamId?: string;
    leagueId?: string | null;
    yahooTeamId?: string | null;
    teamName?: string | null;
    rosters?: Prisma.FantasyRosterUncheckedCreateNestedManyWithoutTeamInput;
    matchupsA?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutTeamARefInput;
    matchupsB?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutTeamBRefInput;
    transactions?: Prisma.FantasyTransactionUncheckedCreateNestedManyWithoutTeamInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedCreateNestedManyWithoutTeamInput;
    waiverPriority?: Prisma.WaiverPriorityUncheckedCreateNestedOneWithoutTeamInput;
    currentPicks?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutCurrentOwnerInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedCreateNestedManyWithoutTeamInput;
    simulations?: Prisma.MatchupSimulationUncheckedCreateNestedManyWithoutTeamInput;
};
export type FantasyTeamCreateOrConnectWithoutOriginalPicksInput = {
    where: Prisma.FantasyTeamWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyTeamCreateWithoutOriginalPicksInput, Prisma.FantasyTeamUncheckedCreateWithoutOriginalPicksInput>;
};
export type FantasyTeamCreateWithoutCurrentPicksInput = {
    teamId?: string;
    yahooTeamId?: string | null;
    teamName?: string | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutTeamsInput;
    rosters?: Prisma.FantasyRosterCreateNestedManyWithoutTeamInput;
    matchupsA?: Prisma.FantasyMatchupCreateNestedManyWithoutTeamARefInput;
    matchupsB?: Prisma.FantasyMatchupCreateNestedManyWithoutTeamBRefInput;
    transactions?: Prisma.FantasyTransactionCreateNestedManyWithoutTeamInput;
    draftResults?: Prisma.FantasyDraftResultCreateNestedManyWithoutTeamInput;
    waiverPriority?: Prisma.WaiverPriorityCreateNestedOneWithoutTeamInput;
    originalPicks?: Prisma.DraftPickTradedCreateNestedManyWithoutOriginalTeamInput;
    keeperAssignments?: Prisma.KeeperAssignmentCreateNestedManyWithoutTeamInput;
    simulations?: Prisma.MatchupSimulationCreateNestedManyWithoutTeamInput;
};
export type FantasyTeamUncheckedCreateWithoutCurrentPicksInput = {
    teamId?: string;
    leagueId?: string | null;
    yahooTeamId?: string | null;
    teamName?: string | null;
    rosters?: Prisma.FantasyRosterUncheckedCreateNestedManyWithoutTeamInput;
    matchupsA?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutTeamARefInput;
    matchupsB?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutTeamBRefInput;
    transactions?: Prisma.FantasyTransactionUncheckedCreateNestedManyWithoutTeamInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedCreateNestedManyWithoutTeamInput;
    waiverPriority?: Prisma.WaiverPriorityUncheckedCreateNestedOneWithoutTeamInput;
    originalPicks?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutOriginalTeamInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedCreateNestedManyWithoutTeamInput;
    simulations?: Prisma.MatchupSimulationUncheckedCreateNestedManyWithoutTeamInput;
};
export type FantasyTeamCreateOrConnectWithoutCurrentPicksInput = {
    where: Prisma.FantasyTeamWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyTeamCreateWithoutCurrentPicksInput, Prisma.FantasyTeamUncheckedCreateWithoutCurrentPicksInput>;
};
export type FantasyTeamUpsertWithoutOriginalPicksInput = {
    update: Prisma.XOR<Prisma.FantasyTeamUpdateWithoutOriginalPicksInput, Prisma.FantasyTeamUncheckedUpdateWithoutOriginalPicksInput>;
    create: Prisma.XOR<Prisma.FantasyTeamCreateWithoutOriginalPicksInput, Prisma.FantasyTeamUncheckedCreateWithoutOriginalPicksInput>;
    where?: Prisma.FantasyTeamWhereInput;
};
export type FantasyTeamUpdateToOneWithWhereWithoutOriginalPicksInput = {
    where?: Prisma.FantasyTeamWhereInput;
    data: Prisma.XOR<Prisma.FantasyTeamUpdateWithoutOriginalPicksInput, Prisma.FantasyTeamUncheckedUpdateWithoutOriginalPicksInput>;
};
export type FantasyTeamUpdateWithoutOriginalPicksInput = {
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutTeamsNestedInput;
    rosters?: Prisma.FantasyRosterUpdateManyWithoutTeamNestedInput;
    matchupsA?: Prisma.FantasyMatchupUpdateManyWithoutTeamARefNestedInput;
    matchupsB?: Prisma.FantasyMatchupUpdateManyWithoutTeamBRefNestedInput;
    transactions?: Prisma.FantasyTransactionUpdateManyWithoutTeamNestedInput;
    draftResults?: Prisma.FantasyDraftResultUpdateManyWithoutTeamNestedInput;
    waiverPriority?: Prisma.WaiverPriorityUpdateOneWithoutTeamNestedInput;
    currentPicks?: Prisma.DraftPickTradedUpdateManyWithoutCurrentOwnerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUpdateManyWithoutTeamNestedInput;
    simulations?: Prisma.MatchupSimulationUpdateManyWithoutTeamNestedInput;
};
export type FantasyTeamUncheckedUpdateWithoutOriginalPicksInput = {
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    yahooTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rosters?: Prisma.FantasyRosterUncheckedUpdateManyWithoutTeamNestedInput;
    matchupsA?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutTeamARefNestedInput;
    matchupsB?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutTeamBRefNestedInput;
    transactions?: Prisma.FantasyTransactionUncheckedUpdateManyWithoutTeamNestedInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedUpdateManyWithoutTeamNestedInput;
    waiverPriority?: Prisma.WaiverPriorityUncheckedUpdateOneWithoutTeamNestedInput;
    currentPicks?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutCurrentOwnerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedUpdateManyWithoutTeamNestedInput;
    simulations?: Prisma.MatchupSimulationUncheckedUpdateManyWithoutTeamNestedInput;
};
export type FantasyTeamUpsertWithoutCurrentPicksInput = {
    update: Prisma.XOR<Prisma.FantasyTeamUpdateWithoutCurrentPicksInput, Prisma.FantasyTeamUncheckedUpdateWithoutCurrentPicksInput>;
    create: Prisma.XOR<Prisma.FantasyTeamCreateWithoutCurrentPicksInput, Prisma.FantasyTeamUncheckedCreateWithoutCurrentPicksInput>;
    where?: Prisma.FantasyTeamWhereInput;
};
export type FantasyTeamUpdateToOneWithWhereWithoutCurrentPicksInput = {
    where?: Prisma.FantasyTeamWhereInput;
    data: Prisma.XOR<Prisma.FantasyTeamUpdateWithoutCurrentPicksInput, Prisma.FantasyTeamUncheckedUpdateWithoutCurrentPicksInput>;
};
export type FantasyTeamUpdateWithoutCurrentPicksInput = {
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutTeamsNestedInput;
    rosters?: Prisma.FantasyRosterUpdateManyWithoutTeamNestedInput;
    matchupsA?: Prisma.FantasyMatchupUpdateManyWithoutTeamARefNestedInput;
    matchupsB?: Prisma.FantasyMatchupUpdateManyWithoutTeamBRefNestedInput;
    transactions?: Prisma.FantasyTransactionUpdateManyWithoutTeamNestedInput;
    draftResults?: Prisma.FantasyDraftResultUpdateManyWithoutTeamNestedInput;
    waiverPriority?: Prisma.WaiverPriorityUpdateOneWithoutTeamNestedInput;
    originalPicks?: Prisma.DraftPickTradedUpdateManyWithoutOriginalTeamNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUpdateManyWithoutTeamNestedInput;
    simulations?: Prisma.MatchupSimulationUpdateManyWithoutTeamNestedInput;
};
export type FantasyTeamUncheckedUpdateWithoutCurrentPicksInput = {
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    yahooTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rosters?: Prisma.FantasyRosterUncheckedUpdateManyWithoutTeamNestedInput;
    matchupsA?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutTeamARefNestedInput;
    matchupsB?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutTeamBRefNestedInput;
    transactions?: Prisma.FantasyTransactionUncheckedUpdateManyWithoutTeamNestedInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedUpdateManyWithoutTeamNestedInput;
    waiverPriority?: Prisma.WaiverPriorityUncheckedUpdateOneWithoutTeamNestedInput;
    originalPicks?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutOriginalTeamNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedUpdateManyWithoutTeamNestedInput;
    simulations?: Prisma.MatchupSimulationUncheckedUpdateManyWithoutTeamNestedInput;
};
export type FantasyTeamCreateWithoutKeeperAssignmentsInput = {
    teamId?: string;
    yahooTeamId?: string | null;
    teamName?: string | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutTeamsInput;
    rosters?: Prisma.FantasyRosterCreateNestedManyWithoutTeamInput;
    matchupsA?: Prisma.FantasyMatchupCreateNestedManyWithoutTeamARefInput;
    matchupsB?: Prisma.FantasyMatchupCreateNestedManyWithoutTeamBRefInput;
    transactions?: Prisma.FantasyTransactionCreateNestedManyWithoutTeamInput;
    draftResults?: Prisma.FantasyDraftResultCreateNestedManyWithoutTeamInput;
    waiverPriority?: Prisma.WaiverPriorityCreateNestedOneWithoutTeamInput;
    originalPicks?: Prisma.DraftPickTradedCreateNestedManyWithoutOriginalTeamInput;
    currentPicks?: Prisma.DraftPickTradedCreateNestedManyWithoutCurrentOwnerInput;
    simulations?: Prisma.MatchupSimulationCreateNestedManyWithoutTeamInput;
};
export type FantasyTeamUncheckedCreateWithoutKeeperAssignmentsInput = {
    teamId?: string;
    leagueId?: string | null;
    yahooTeamId?: string | null;
    teamName?: string | null;
    rosters?: Prisma.FantasyRosterUncheckedCreateNestedManyWithoutTeamInput;
    matchupsA?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutTeamARefInput;
    matchupsB?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutTeamBRefInput;
    transactions?: Prisma.FantasyTransactionUncheckedCreateNestedManyWithoutTeamInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedCreateNestedManyWithoutTeamInput;
    waiverPriority?: Prisma.WaiverPriorityUncheckedCreateNestedOneWithoutTeamInput;
    originalPicks?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutOriginalTeamInput;
    currentPicks?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutCurrentOwnerInput;
    simulations?: Prisma.MatchupSimulationUncheckedCreateNestedManyWithoutTeamInput;
};
export type FantasyTeamCreateOrConnectWithoutKeeperAssignmentsInput = {
    where: Prisma.FantasyTeamWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyTeamCreateWithoutKeeperAssignmentsInput, Prisma.FantasyTeamUncheckedCreateWithoutKeeperAssignmentsInput>;
};
export type FantasyTeamUpsertWithoutKeeperAssignmentsInput = {
    update: Prisma.XOR<Prisma.FantasyTeamUpdateWithoutKeeperAssignmentsInput, Prisma.FantasyTeamUncheckedUpdateWithoutKeeperAssignmentsInput>;
    create: Prisma.XOR<Prisma.FantasyTeamCreateWithoutKeeperAssignmentsInput, Prisma.FantasyTeamUncheckedCreateWithoutKeeperAssignmentsInput>;
    where?: Prisma.FantasyTeamWhereInput;
};
export type FantasyTeamUpdateToOneWithWhereWithoutKeeperAssignmentsInput = {
    where?: Prisma.FantasyTeamWhereInput;
    data: Prisma.XOR<Prisma.FantasyTeamUpdateWithoutKeeperAssignmentsInput, Prisma.FantasyTeamUncheckedUpdateWithoutKeeperAssignmentsInput>;
};
export type FantasyTeamUpdateWithoutKeeperAssignmentsInput = {
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutTeamsNestedInput;
    rosters?: Prisma.FantasyRosterUpdateManyWithoutTeamNestedInput;
    matchupsA?: Prisma.FantasyMatchupUpdateManyWithoutTeamARefNestedInput;
    matchupsB?: Prisma.FantasyMatchupUpdateManyWithoutTeamBRefNestedInput;
    transactions?: Prisma.FantasyTransactionUpdateManyWithoutTeamNestedInput;
    draftResults?: Prisma.FantasyDraftResultUpdateManyWithoutTeamNestedInput;
    waiverPriority?: Prisma.WaiverPriorityUpdateOneWithoutTeamNestedInput;
    originalPicks?: Prisma.DraftPickTradedUpdateManyWithoutOriginalTeamNestedInput;
    currentPicks?: Prisma.DraftPickTradedUpdateManyWithoutCurrentOwnerNestedInput;
    simulations?: Prisma.MatchupSimulationUpdateManyWithoutTeamNestedInput;
};
export type FantasyTeamUncheckedUpdateWithoutKeeperAssignmentsInput = {
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    yahooTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rosters?: Prisma.FantasyRosterUncheckedUpdateManyWithoutTeamNestedInput;
    matchupsA?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutTeamARefNestedInput;
    matchupsB?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutTeamBRefNestedInput;
    transactions?: Prisma.FantasyTransactionUncheckedUpdateManyWithoutTeamNestedInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedUpdateManyWithoutTeamNestedInput;
    waiverPriority?: Prisma.WaiverPriorityUncheckedUpdateOneWithoutTeamNestedInput;
    originalPicks?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutOriginalTeamNestedInput;
    currentPicks?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutCurrentOwnerNestedInput;
    simulations?: Prisma.MatchupSimulationUncheckedUpdateManyWithoutTeamNestedInput;
};
export type FantasyTeamCreateWithoutSimulationsInput = {
    teamId?: string;
    yahooTeamId?: string | null;
    teamName?: string | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutTeamsInput;
    rosters?: Prisma.FantasyRosterCreateNestedManyWithoutTeamInput;
    matchupsA?: Prisma.FantasyMatchupCreateNestedManyWithoutTeamARefInput;
    matchupsB?: Prisma.FantasyMatchupCreateNestedManyWithoutTeamBRefInput;
    transactions?: Prisma.FantasyTransactionCreateNestedManyWithoutTeamInput;
    draftResults?: Prisma.FantasyDraftResultCreateNestedManyWithoutTeamInput;
    waiverPriority?: Prisma.WaiverPriorityCreateNestedOneWithoutTeamInput;
    originalPicks?: Prisma.DraftPickTradedCreateNestedManyWithoutOriginalTeamInput;
    currentPicks?: Prisma.DraftPickTradedCreateNestedManyWithoutCurrentOwnerInput;
    keeperAssignments?: Prisma.KeeperAssignmentCreateNestedManyWithoutTeamInput;
};
export type FantasyTeamUncheckedCreateWithoutSimulationsInput = {
    teamId?: string;
    leagueId?: string | null;
    yahooTeamId?: string | null;
    teamName?: string | null;
    rosters?: Prisma.FantasyRosterUncheckedCreateNestedManyWithoutTeamInput;
    matchupsA?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutTeamARefInput;
    matchupsB?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutTeamBRefInput;
    transactions?: Prisma.FantasyTransactionUncheckedCreateNestedManyWithoutTeamInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedCreateNestedManyWithoutTeamInput;
    waiverPriority?: Prisma.WaiverPriorityUncheckedCreateNestedOneWithoutTeamInput;
    originalPicks?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutOriginalTeamInput;
    currentPicks?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutCurrentOwnerInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedCreateNestedManyWithoutTeamInput;
};
export type FantasyTeamCreateOrConnectWithoutSimulationsInput = {
    where: Prisma.FantasyTeamWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyTeamCreateWithoutSimulationsInput, Prisma.FantasyTeamUncheckedCreateWithoutSimulationsInput>;
};
export type FantasyTeamUpsertWithoutSimulationsInput = {
    update: Prisma.XOR<Prisma.FantasyTeamUpdateWithoutSimulationsInput, Prisma.FantasyTeamUncheckedUpdateWithoutSimulationsInput>;
    create: Prisma.XOR<Prisma.FantasyTeamCreateWithoutSimulationsInput, Prisma.FantasyTeamUncheckedCreateWithoutSimulationsInput>;
    where?: Prisma.FantasyTeamWhereInput;
};
export type FantasyTeamUpdateToOneWithWhereWithoutSimulationsInput = {
    where?: Prisma.FantasyTeamWhereInput;
    data: Prisma.XOR<Prisma.FantasyTeamUpdateWithoutSimulationsInput, Prisma.FantasyTeamUncheckedUpdateWithoutSimulationsInput>;
};
export type FantasyTeamUpdateWithoutSimulationsInput = {
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutTeamsNestedInput;
    rosters?: Prisma.FantasyRosterUpdateManyWithoutTeamNestedInput;
    matchupsA?: Prisma.FantasyMatchupUpdateManyWithoutTeamARefNestedInput;
    matchupsB?: Prisma.FantasyMatchupUpdateManyWithoutTeamBRefNestedInput;
    transactions?: Prisma.FantasyTransactionUpdateManyWithoutTeamNestedInput;
    draftResults?: Prisma.FantasyDraftResultUpdateManyWithoutTeamNestedInput;
    waiverPriority?: Prisma.WaiverPriorityUpdateOneWithoutTeamNestedInput;
    originalPicks?: Prisma.DraftPickTradedUpdateManyWithoutOriginalTeamNestedInput;
    currentPicks?: Prisma.DraftPickTradedUpdateManyWithoutCurrentOwnerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUpdateManyWithoutTeamNestedInput;
};
export type FantasyTeamUncheckedUpdateWithoutSimulationsInput = {
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    yahooTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rosters?: Prisma.FantasyRosterUncheckedUpdateManyWithoutTeamNestedInput;
    matchupsA?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutTeamARefNestedInput;
    matchupsB?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutTeamBRefNestedInput;
    transactions?: Prisma.FantasyTransactionUncheckedUpdateManyWithoutTeamNestedInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedUpdateManyWithoutTeamNestedInput;
    waiverPriority?: Prisma.WaiverPriorityUncheckedUpdateOneWithoutTeamNestedInput;
    originalPicks?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutOriginalTeamNestedInput;
    currentPicks?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutCurrentOwnerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedUpdateManyWithoutTeamNestedInput;
};
export type FantasyTeamCreateManyLeagueInput = {
    teamId?: string;
    yahooTeamId?: string | null;
    teamName?: string | null;
};
export type FantasyTeamUpdateWithoutLeagueInput = {
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rosters?: Prisma.FantasyRosterUpdateManyWithoutTeamNestedInput;
    matchupsA?: Prisma.FantasyMatchupUpdateManyWithoutTeamARefNestedInput;
    matchupsB?: Prisma.FantasyMatchupUpdateManyWithoutTeamBRefNestedInput;
    transactions?: Prisma.FantasyTransactionUpdateManyWithoutTeamNestedInput;
    draftResults?: Prisma.FantasyDraftResultUpdateManyWithoutTeamNestedInput;
    waiverPriority?: Prisma.WaiverPriorityUpdateOneWithoutTeamNestedInput;
    originalPicks?: Prisma.DraftPickTradedUpdateManyWithoutOriginalTeamNestedInput;
    currentPicks?: Prisma.DraftPickTradedUpdateManyWithoutCurrentOwnerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUpdateManyWithoutTeamNestedInput;
    simulations?: Prisma.MatchupSimulationUpdateManyWithoutTeamNestedInput;
};
export type FantasyTeamUncheckedUpdateWithoutLeagueInput = {
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rosters?: Prisma.FantasyRosterUncheckedUpdateManyWithoutTeamNestedInput;
    matchupsA?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutTeamARefNestedInput;
    matchupsB?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutTeamBRefNestedInput;
    transactions?: Prisma.FantasyTransactionUncheckedUpdateManyWithoutTeamNestedInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedUpdateManyWithoutTeamNestedInput;
    waiverPriority?: Prisma.WaiverPriorityUncheckedUpdateOneWithoutTeamNestedInput;
    originalPicks?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutOriginalTeamNestedInput;
    currentPicks?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutCurrentOwnerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedUpdateManyWithoutTeamNestedInput;
    simulations?: Prisma.MatchupSimulationUncheckedUpdateManyWithoutTeamNestedInput;
};
export type FantasyTeamUncheckedUpdateManyWithoutLeagueInput = {
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooTeamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type FantasyTeamCountOutputType = {
    rosters: number;
    matchupsA: number;
    matchupsB: number;
    transactions: number;
    draftResults: number;
    originalPicks: number;
    currentPicks: number;
    keeperAssignments: number;
    simulations: number;
};
export type FantasyTeamCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    rosters?: boolean | FantasyTeamCountOutputTypeCountRostersArgs;
    matchupsA?: boolean | FantasyTeamCountOutputTypeCountMatchupsAArgs;
    matchupsB?: boolean | FantasyTeamCountOutputTypeCountMatchupsBArgs;
    transactions?: boolean | FantasyTeamCountOutputTypeCountTransactionsArgs;
    draftResults?: boolean | FantasyTeamCountOutputTypeCountDraftResultsArgs;
    originalPicks?: boolean | FantasyTeamCountOutputTypeCountOriginalPicksArgs;
    currentPicks?: boolean | FantasyTeamCountOutputTypeCountCurrentPicksArgs;
    keeperAssignments?: boolean | FantasyTeamCountOutputTypeCountKeeperAssignmentsArgs;
    simulations?: boolean | FantasyTeamCountOutputTypeCountSimulationsArgs;
};
export type FantasyTeamCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTeamCountOutputTypeSelect<ExtArgs> | null;
};
export type FantasyTeamCountOutputTypeCountRostersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyRosterWhereInput;
};
export type FantasyTeamCountOutputTypeCountMatchupsAArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyMatchupWhereInput;
};
export type FantasyTeamCountOutputTypeCountMatchupsBArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyMatchupWhereInput;
};
export type FantasyTeamCountOutputTypeCountTransactionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyTransactionWhereInput;
};
export type FantasyTeamCountOutputTypeCountDraftResultsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyDraftResultWhereInput;
};
export type FantasyTeamCountOutputTypeCountOriginalPicksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DraftPickTradedWhereInput;
};
export type FantasyTeamCountOutputTypeCountCurrentPicksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DraftPickTradedWhereInput;
};
export type FantasyTeamCountOutputTypeCountKeeperAssignmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.KeeperAssignmentWhereInput;
};
export type FantasyTeamCountOutputTypeCountSimulationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MatchupSimulationWhereInput;
};
export type FantasyTeamSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    teamId?: boolean;
    leagueId?: boolean;
    yahooTeamId?: boolean;
    teamName?: boolean;
    league?: boolean | Prisma.FantasyTeam$leagueArgs<ExtArgs>;
    rosters?: boolean | Prisma.FantasyTeam$rostersArgs<ExtArgs>;
    matchupsA?: boolean | Prisma.FantasyTeam$matchupsAArgs<ExtArgs>;
    matchupsB?: boolean | Prisma.FantasyTeam$matchupsBArgs<ExtArgs>;
    transactions?: boolean | Prisma.FantasyTeam$transactionsArgs<ExtArgs>;
    draftResults?: boolean | Prisma.FantasyTeam$draftResultsArgs<ExtArgs>;
    waiverPriority?: boolean | Prisma.FantasyTeam$waiverPriorityArgs<ExtArgs>;
    originalPicks?: boolean | Prisma.FantasyTeam$originalPicksArgs<ExtArgs>;
    currentPicks?: boolean | Prisma.FantasyTeam$currentPicksArgs<ExtArgs>;
    keeperAssignments?: boolean | Prisma.FantasyTeam$keeperAssignmentsArgs<ExtArgs>;
    simulations?: boolean | Prisma.FantasyTeam$simulationsArgs<ExtArgs>;
    _count?: boolean | Prisma.FantasyTeamCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["fantasyTeam"]>;
export type FantasyTeamSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    teamId?: boolean;
    leagueId?: boolean;
    yahooTeamId?: boolean;
    teamName?: boolean;
    league?: boolean | Prisma.FantasyTeam$leagueArgs<ExtArgs>;
}, ExtArgs["result"]["fantasyTeam"]>;
export type FantasyTeamSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    teamId?: boolean;
    leagueId?: boolean;
    yahooTeamId?: boolean;
    teamName?: boolean;
    league?: boolean | Prisma.FantasyTeam$leagueArgs<ExtArgs>;
}, ExtArgs["result"]["fantasyTeam"]>;
export type FantasyTeamSelectScalar = {
    teamId?: boolean;
    leagueId?: boolean;
    yahooTeamId?: boolean;
    teamName?: boolean;
};
export type FantasyTeamOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"teamId" | "leagueId" | "yahooTeamId" | "teamName", ExtArgs["result"]["fantasyTeam"]>;
export type FantasyTeamInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    league?: boolean | Prisma.FantasyTeam$leagueArgs<ExtArgs>;
    rosters?: boolean | Prisma.FantasyTeam$rostersArgs<ExtArgs>;
    matchupsA?: boolean | Prisma.FantasyTeam$matchupsAArgs<ExtArgs>;
    matchupsB?: boolean | Prisma.FantasyTeam$matchupsBArgs<ExtArgs>;
    transactions?: boolean | Prisma.FantasyTeam$transactionsArgs<ExtArgs>;
    draftResults?: boolean | Prisma.FantasyTeam$draftResultsArgs<ExtArgs>;
    waiverPriority?: boolean | Prisma.FantasyTeam$waiverPriorityArgs<ExtArgs>;
    originalPicks?: boolean | Prisma.FantasyTeam$originalPicksArgs<ExtArgs>;
    currentPicks?: boolean | Prisma.FantasyTeam$currentPicksArgs<ExtArgs>;
    keeperAssignments?: boolean | Prisma.FantasyTeam$keeperAssignmentsArgs<ExtArgs>;
    simulations?: boolean | Prisma.FantasyTeam$simulationsArgs<ExtArgs>;
    _count?: boolean | Prisma.FantasyTeamCountOutputTypeDefaultArgs<ExtArgs>;
};
export type FantasyTeamIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    league?: boolean | Prisma.FantasyTeam$leagueArgs<ExtArgs>;
};
export type FantasyTeamIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    league?: boolean | Prisma.FantasyTeam$leagueArgs<ExtArgs>;
};
export type $FantasyTeamPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "FantasyTeam";
    objects: {
        league: Prisma.$FantasyLeaguePayload<ExtArgs> | null;
        rosters: Prisma.$FantasyRosterPayload<ExtArgs>[];
        matchupsA: Prisma.$FantasyMatchupPayload<ExtArgs>[];
        matchupsB: Prisma.$FantasyMatchupPayload<ExtArgs>[];
        transactions: Prisma.$FantasyTransactionPayload<ExtArgs>[];
        draftResults: Prisma.$FantasyDraftResultPayload<ExtArgs>[];
        waiverPriority: Prisma.$WaiverPriorityPayload<ExtArgs> | null;
        originalPicks: Prisma.$DraftPickTradedPayload<ExtArgs>[];
        currentPicks: Prisma.$DraftPickTradedPayload<ExtArgs>[];
        keeperAssignments: Prisma.$KeeperAssignmentPayload<ExtArgs>[];
        simulations: Prisma.$MatchupSimulationPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        teamId: string;
        leagueId: string | null;
        yahooTeamId: string | null;
        teamName: string | null;
    }, ExtArgs["result"]["fantasyTeam"]>;
    composites: {};
};
export type FantasyTeamGetPayload<S extends boolean | null | undefined | FantasyTeamDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$FantasyTeamPayload, S>;
export type FantasyTeamCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<FantasyTeamFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: FantasyTeamCountAggregateInputType | true;
};
export interface FantasyTeamDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['FantasyTeam'];
        meta: {
            name: 'FantasyTeam';
        };
    };
    findUnique<T extends FantasyTeamFindUniqueArgs>(args: Prisma.SelectSubset<T, FantasyTeamFindUniqueArgs<ExtArgs>>): Prisma.Prisma__FantasyTeamClient<runtime.Types.Result.GetResult<Prisma.$FantasyTeamPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends FantasyTeamFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, FantasyTeamFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__FantasyTeamClient<runtime.Types.Result.GetResult<Prisma.$FantasyTeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends FantasyTeamFindFirstArgs>(args?: Prisma.SelectSubset<T, FantasyTeamFindFirstArgs<ExtArgs>>): Prisma.Prisma__FantasyTeamClient<runtime.Types.Result.GetResult<Prisma.$FantasyTeamPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends FantasyTeamFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, FantasyTeamFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__FantasyTeamClient<runtime.Types.Result.GetResult<Prisma.$FantasyTeamPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends FantasyTeamFindManyArgs>(args?: Prisma.SelectSubset<T, FantasyTeamFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyTeamPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends FantasyTeamCreateArgs>(args: Prisma.SelectSubset<T, FantasyTeamCreateArgs<ExtArgs>>): Prisma.Prisma__FantasyTeamClient<runtime.Types.Result.GetResult<Prisma.$FantasyTeamPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends FantasyTeamCreateManyArgs>(args?: Prisma.SelectSubset<T, FantasyTeamCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends FantasyTeamCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, FantasyTeamCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyTeamPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends FantasyTeamDeleteArgs>(args: Prisma.SelectSubset<T, FantasyTeamDeleteArgs<ExtArgs>>): Prisma.Prisma__FantasyTeamClient<runtime.Types.Result.GetResult<Prisma.$FantasyTeamPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends FantasyTeamUpdateArgs>(args: Prisma.SelectSubset<T, FantasyTeamUpdateArgs<ExtArgs>>): Prisma.Prisma__FantasyTeamClient<runtime.Types.Result.GetResult<Prisma.$FantasyTeamPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends FantasyTeamDeleteManyArgs>(args?: Prisma.SelectSubset<T, FantasyTeamDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends FantasyTeamUpdateManyArgs>(args: Prisma.SelectSubset<T, FantasyTeamUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends FantasyTeamUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, FantasyTeamUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyTeamPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends FantasyTeamUpsertArgs>(args: Prisma.SelectSubset<T, FantasyTeamUpsertArgs<ExtArgs>>): Prisma.Prisma__FantasyTeamClient<runtime.Types.Result.GetResult<Prisma.$FantasyTeamPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends FantasyTeamCountArgs>(args?: Prisma.Subset<T, FantasyTeamCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], FantasyTeamCountAggregateOutputType> : number>;
    aggregate<T extends FantasyTeamAggregateArgs>(args: Prisma.Subset<T, FantasyTeamAggregateArgs>): Prisma.PrismaPromise<GetFantasyTeamAggregateType<T>>;
    groupBy<T extends FantasyTeamGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: FantasyTeamGroupByArgs['orderBy'];
    } : {
        orderBy?: FantasyTeamGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, FantasyTeamGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFantasyTeamGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: FantasyTeamFieldRefs;
}
export interface Prisma__FantasyTeamClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    league<T extends Prisma.FantasyTeam$leagueArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyTeam$leagueArgs<ExtArgs>>): Prisma.Prisma__FantasyLeagueClient<runtime.Types.Result.GetResult<Prisma.$FantasyLeaguePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    rosters<T extends Prisma.FantasyTeam$rostersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyTeam$rostersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyRosterPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    matchupsA<T extends Prisma.FantasyTeam$matchupsAArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyTeam$matchupsAArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyMatchupPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    matchupsB<T extends Prisma.FantasyTeam$matchupsBArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyTeam$matchupsBArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyMatchupPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    transactions<T extends Prisma.FantasyTeam$transactionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyTeam$transactionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyTransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    draftResults<T extends Prisma.FantasyTeam$draftResultsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyTeam$draftResultsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyDraftResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    waiverPriority<T extends Prisma.FantasyTeam$waiverPriorityArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyTeam$waiverPriorityArgs<ExtArgs>>): Prisma.Prisma__WaiverPriorityClient<runtime.Types.Result.GetResult<Prisma.$WaiverPriorityPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    originalPicks<T extends Prisma.FantasyTeam$originalPicksArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyTeam$originalPicksArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DraftPickTradedPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    currentPicks<T extends Prisma.FantasyTeam$currentPicksArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyTeam$currentPicksArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DraftPickTradedPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    keeperAssignments<T extends Prisma.FantasyTeam$keeperAssignmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyTeam$keeperAssignmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$KeeperAssignmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    simulations<T extends Prisma.FantasyTeam$simulationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyTeam$simulationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MatchupSimulationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface FantasyTeamFieldRefs {
    readonly teamId: Prisma.FieldRef<"FantasyTeam", 'String'>;
    readonly leagueId: Prisma.FieldRef<"FantasyTeam", 'String'>;
    readonly yahooTeamId: Prisma.FieldRef<"FantasyTeam", 'String'>;
    readonly teamName: Prisma.FieldRef<"FantasyTeam", 'String'>;
}
export type FantasyTeamFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTeamSelect<ExtArgs> | null;
    omit?: Prisma.FantasyTeamOmit<ExtArgs> | null;
    include?: Prisma.FantasyTeamInclude<ExtArgs> | null;
    where: Prisma.FantasyTeamWhereUniqueInput;
};
export type FantasyTeamFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTeamSelect<ExtArgs> | null;
    omit?: Prisma.FantasyTeamOmit<ExtArgs> | null;
    include?: Prisma.FantasyTeamInclude<ExtArgs> | null;
    where: Prisma.FantasyTeamWhereUniqueInput;
};
export type FantasyTeamFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTeamSelect<ExtArgs> | null;
    omit?: Prisma.FantasyTeamOmit<ExtArgs> | null;
    include?: Prisma.FantasyTeamInclude<ExtArgs> | null;
    where?: Prisma.FantasyTeamWhereInput;
    orderBy?: Prisma.FantasyTeamOrderByWithRelationInput | Prisma.FantasyTeamOrderByWithRelationInput[];
    cursor?: Prisma.FantasyTeamWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FantasyTeamScalarFieldEnum | Prisma.FantasyTeamScalarFieldEnum[];
};
export type FantasyTeamFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTeamSelect<ExtArgs> | null;
    omit?: Prisma.FantasyTeamOmit<ExtArgs> | null;
    include?: Prisma.FantasyTeamInclude<ExtArgs> | null;
    where?: Prisma.FantasyTeamWhereInput;
    orderBy?: Prisma.FantasyTeamOrderByWithRelationInput | Prisma.FantasyTeamOrderByWithRelationInput[];
    cursor?: Prisma.FantasyTeamWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FantasyTeamScalarFieldEnum | Prisma.FantasyTeamScalarFieldEnum[];
};
export type FantasyTeamFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTeamSelect<ExtArgs> | null;
    omit?: Prisma.FantasyTeamOmit<ExtArgs> | null;
    include?: Prisma.FantasyTeamInclude<ExtArgs> | null;
    where?: Prisma.FantasyTeamWhereInput;
    orderBy?: Prisma.FantasyTeamOrderByWithRelationInput | Prisma.FantasyTeamOrderByWithRelationInput[];
    cursor?: Prisma.FantasyTeamWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FantasyTeamScalarFieldEnum | Prisma.FantasyTeamScalarFieldEnum[];
};
export type FantasyTeamCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTeamSelect<ExtArgs> | null;
    omit?: Prisma.FantasyTeamOmit<ExtArgs> | null;
    include?: Prisma.FantasyTeamInclude<ExtArgs> | null;
    data?: Prisma.XOR<Prisma.FantasyTeamCreateInput, Prisma.FantasyTeamUncheckedCreateInput>;
};
export type FantasyTeamCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.FantasyTeamCreateManyInput | Prisma.FantasyTeamCreateManyInput[];
    skipDuplicates?: boolean;
};
export type FantasyTeamCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTeamSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FantasyTeamOmit<ExtArgs> | null;
    data: Prisma.FantasyTeamCreateManyInput | Prisma.FantasyTeamCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.FantasyTeamIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type FantasyTeamUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTeamSelect<ExtArgs> | null;
    omit?: Prisma.FantasyTeamOmit<ExtArgs> | null;
    include?: Prisma.FantasyTeamInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FantasyTeamUpdateInput, Prisma.FantasyTeamUncheckedUpdateInput>;
    where: Prisma.FantasyTeamWhereUniqueInput;
};
export type FantasyTeamUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.FantasyTeamUpdateManyMutationInput, Prisma.FantasyTeamUncheckedUpdateManyInput>;
    where?: Prisma.FantasyTeamWhereInput;
    limit?: number;
};
export type FantasyTeamUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTeamSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FantasyTeamOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FantasyTeamUpdateManyMutationInput, Prisma.FantasyTeamUncheckedUpdateManyInput>;
    where?: Prisma.FantasyTeamWhereInput;
    limit?: number;
    include?: Prisma.FantasyTeamIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type FantasyTeamUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTeamSelect<ExtArgs> | null;
    omit?: Prisma.FantasyTeamOmit<ExtArgs> | null;
    include?: Prisma.FantasyTeamInclude<ExtArgs> | null;
    where: Prisma.FantasyTeamWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyTeamCreateInput, Prisma.FantasyTeamUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.FantasyTeamUpdateInput, Prisma.FantasyTeamUncheckedUpdateInput>;
};
export type FantasyTeamDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTeamSelect<ExtArgs> | null;
    omit?: Prisma.FantasyTeamOmit<ExtArgs> | null;
    include?: Prisma.FantasyTeamInclude<ExtArgs> | null;
    where: Prisma.FantasyTeamWhereUniqueInput;
};
export type FantasyTeamDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyTeamWhereInput;
    limit?: number;
};
export type FantasyTeam$leagueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyLeagueSelect<ExtArgs> | null;
    omit?: Prisma.FantasyLeagueOmit<ExtArgs> | null;
    include?: Prisma.FantasyLeagueInclude<ExtArgs> | null;
    where?: Prisma.FantasyLeagueWhereInput;
};
export type FantasyTeam$rostersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyRosterSelect<ExtArgs> | null;
    omit?: Prisma.FantasyRosterOmit<ExtArgs> | null;
    include?: Prisma.FantasyRosterInclude<ExtArgs> | null;
    where?: Prisma.FantasyRosterWhereInput;
    orderBy?: Prisma.FantasyRosterOrderByWithRelationInput | Prisma.FantasyRosterOrderByWithRelationInput[];
    cursor?: Prisma.FantasyRosterWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FantasyRosterScalarFieldEnum | Prisma.FantasyRosterScalarFieldEnum[];
};
export type FantasyTeam$matchupsAArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyMatchupSelect<ExtArgs> | null;
    omit?: Prisma.FantasyMatchupOmit<ExtArgs> | null;
    include?: Prisma.FantasyMatchupInclude<ExtArgs> | null;
    where?: Prisma.FantasyMatchupWhereInput;
    orderBy?: Prisma.FantasyMatchupOrderByWithRelationInput | Prisma.FantasyMatchupOrderByWithRelationInput[];
    cursor?: Prisma.FantasyMatchupWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FantasyMatchupScalarFieldEnum | Prisma.FantasyMatchupScalarFieldEnum[];
};
export type FantasyTeam$matchupsBArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyMatchupSelect<ExtArgs> | null;
    omit?: Prisma.FantasyMatchupOmit<ExtArgs> | null;
    include?: Prisma.FantasyMatchupInclude<ExtArgs> | null;
    where?: Prisma.FantasyMatchupWhereInput;
    orderBy?: Prisma.FantasyMatchupOrderByWithRelationInput | Prisma.FantasyMatchupOrderByWithRelationInput[];
    cursor?: Prisma.FantasyMatchupWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FantasyMatchupScalarFieldEnum | Prisma.FantasyMatchupScalarFieldEnum[];
};
export type FantasyTeam$transactionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTransactionSelect<ExtArgs> | null;
    omit?: Prisma.FantasyTransactionOmit<ExtArgs> | null;
    include?: Prisma.FantasyTransactionInclude<ExtArgs> | null;
    where?: Prisma.FantasyTransactionWhereInput;
    orderBy?: Prisma.FantasyTransactionOrderByWithRelationInput | Prisma.FantasyTransactionOrderByWithRelationInput[];
    cursor?: Prisma.FantasyTransactionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FantasyTransactionScalarFieldEnum | Prisma.FantasyTransactionScalarFieldEnum[];
};
export type FantasyTeam$draftResultsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FantasyTeam$waiverPriorityArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WaiverPrioritySelect<ExtArgs> | null;
    omit?: Prisma.WaiverPriorityOmit<ExtArgs> | null;
    include?: Prisma.WaiverPriorityInclude<ExtArgs> | null;
    where?: Prisma.WaiverPriorityWhereInput;
};
export type FantasyTeam$originalPicksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FantasyTeam$currentPicksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FantasyTeam$keeperAssignmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FantasyTeam$simulationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FantasyTeamDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTeamSelect<ExtArgs> | null;
    omit?: Prisma.FantasyTeamOmit<ExtArgs> | null;
    include?: Prisma.FantasyTeamInclude<ExtArgs> | null;
};
export {};
