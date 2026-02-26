import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type FantasyLeagueModel = runtime.Types.Result.DefaultSelection<Prisma.$FantasyLeaguePayload>;
export type AggregateFantasyLeague = {
    _count: FantasyLeagueCountAggregateOutputType | null;
    _avg: FantasyLeagueAvgAggregateOutputType | null;
    _sum: FantasyLeagueSumAggregateOutputType | null;
    _min: FantasyLeagueMinAggregateOutputType | null;
    _max: FantasyLeagueMaxAggregateOutputType | null;
};
export type FantasyLeagueAvgAggregateOutputType = {
    season: number | null;
    playoffStartWeek: number | null;
    playoffTeams: number | null;
    teamsCount: number | null;
    weeklyAcquisitionLimit: number | null;
};
export type FantasyLeagueSumAggregateOutputType = {
    season: number | null;
    playoffStartWeek: number | null;
    playoffTeams: number | null;
    teamsCount: number | null;
    weeklyAcquisitionLimit: number | null;
};
export type FantasyLeagueMinAggregateOutputType = {
    leagueId: string | null;
    yahooLeagueId: string | null;
    name: string | null;
    season: number | null;
    playoffStartWeek: number | null;
    playoffTeams: number | null;
    teamsCount: number | null;
    weeklyAcquisitionLimit: number | null;
};
export type FantasyLeagueMaxAggregateOutputType = {
    leagueId: string | null;
    yahooLeagueId: string | null;
    name: string | null;
    season: number | null;
    playoffStartWeek: number | null;
    playoffTeams: number | null;
    teamsCount: number | null;
    weeklyAcquisitionLimit: number | null;
};
export type FantasyLeagueCountAggregateOutputType = {
    leagueId: number;
    yahooLeagueId: number;
    name: number;
    season: number;
    playoffStartWeek: number;
    playoffTeams: number;
    teamsCount: number;
    weeklyAcquisitionLimit: number;
    _all: number;
};
export type FantasyLeagueAvgAggregateInputType = {
    season?: true;
    playoffStartWeek?: true;
    playoffTeams?: true;
    teamsCount?: true;
    weeklyAcquisitionLimit?: true;
};
export type FantasyLeagueSumAggregateInputType = {
    season?: true;
    playoffStartWeek?: true;
    playoffTeams?: true;
    teamsCount?: true;
    weeklyAcquisitionLimit?: true;
};
export type FantasyLeagueMinAggregateInputType = {
    leagueId?: true;
    yahooLeagueId?: true;
    name?: true;
    season?: true;
    playoffStartWeek?: true;
    playoffTeams?: true;
    teamsCount?: true;
    weeklyAcquisitionLimit?: true;
};
export type FantasyLeagueMaxAggregateInputType = {
    leagueId?: true;
    yahooLeagueId?: true;
    name?: true;
    season?: true;
    playoffStartWeek?: true;
    playoffTeams?: true;
    teamsCount?: true;
    weeklyAcquisitionLimit?: true;
};
export type FantasyLeagueCountAggregateInputType = {
    leagueId?: true;
    yahooLeagueId?: true;
    name?: true;
    season?: true;
    playoffStartWeek?: true;
    playoffTeams?: true;
    teamsCount?: true;
    weeklyAcquisitionLimit?: true;
    _all?: true;
};
export type FantasyLeagueAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyLeagueWhereInput;
    orderBy?: Prisma.FantasyLeagueOrderByWithRelationInput | Prisma.FantasyLeagueOrderByWithRelationInput[];
    cursor?: Prisma.FantasyLeagueWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | FantasyLeagueCountAggregateInputType;
    _avg?: FantasyLeagueAvgAggregateInputType;
    _sum?: FantasyLeagueSumAggregateInputType;
    _min?: FantasyLeagueMinAggregateInputType;
    _max?: FantasyLeagueMaxAggregateInputType;
};
export type GetFantasyLeagueAggregateType<T extends FantasyLeagueAggregateArgs> = {
    [P in keyof T & keyof AggregateFantasyLeague]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateFantasyLeague[P]> : Prisma.GetScalarType<T[P], AggregateFantasyLeague[P]>;
};
export type FantasyLeagueGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyLeagueWhereInput;
    orderBy?: Prisma.FantasyLeagueOrderByWithAggregationInput | Prisma.FantasyLeagueOrderByWithAggregationInput[];
    by: Prisma.FantasyLeagueScalarFieldEnum[] | Prisma.FantasyLeagueScalarFieldEnum;
    having?: Prisma.FantasyLeagueScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: FantasyLeagueCountAggregateInputType | true;
    _avg?: FantasyLeagueAvgAggregateInputType;
    _sum?: FantasyLeagueSumAggregateInputType;
    _min?: FantasyLeagueMinAggregateInputType;
    _max?: FantasyLeagueMaxAggregateInputType;
};
export type FantasyLeagueGroupByOutputType = {
    leagueId: string;
    yahooLeagueId: string | null;
    name: string | null;
    season: number | null;
    playoffStartWeek: number | null;
    playoffTeams: number | null;
    teamsCount: number | null;
    weeklyAcquisitionLimit: number | null;
    _count: FantasyLeagueCountAggregateOutputType | null;
    _avg: FantasyLeagueAvgAggregateOutputType | null;
    _sum: FantasyLeagueSumAggregateOutputType | null;
    _min: FantasyLeagueMinAggregateOutputType | null;
    _max: FantasyLeagueMaxAggregateOutputType | null;
};
type GetFantasyLeagueGroupByPayload<T extends FantasyLeagueGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<FantasyLeagueGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof FantasyLeagueGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], FantasyLeagueGroupByOutputType[P]> : Prisma.GetScalarType<T[P], FantasyLeagueGroupByOutputType[P]>;
}>>;
export type FantasyLeagueWhereInput = {
    AND?: Prisma.FantasyLeagueWhereInput | Prisma.FantasyLeagueWhereInput[];
    OR?: Prisma.FantasyLeagueWhereInput[];
    NOT?: Prisma.FantasyLeagueWhereInput | Prisma.FantasyLeagueWhereInput[];
    leagueId?: Prisma.UuidFilter<"FantasyLeague"> | string;
    yahooLeagueId?: Prisma.StringNullableFilter<"FantasyLeague"> | string | null;
    name?: Prisma.StringNullableFilter<"FantasyLeague"> | string | null;
    season?: Prisma.IntNullableFilter<"FantasyLeague"> | number | null;
    playoffStartWeek?: Prisma.IntNullableFilter<"FantasyLeague"> | number | null;
    playoffTeams?: Prisma.IntNullableFilter<"FantasyLeague"> | number | null;
    teamsCount?: Prisma.IntNullableFilter<"FantasyLeague"> | number | null;
    weeklyAcquisitionLimit?: Prisma.IntNullableFilter<"FantasyLeague"> | number | null;
    teams?: Prisma.FantasyTeamListRelationFilter;
    rosters?: Prisma.FantasyRosterListRelationFilter;
    matchups?: Prisma.FantasyMatchupListRelationFilter;
    transactions?: Prisma.FantasyTransactionListRelationFilter;
    draftResults?: Prisma.FantasyDraftResultListRelationFilter;
    draftPicksTraded?: Prisma.DraftPickTradedListRelationFilter;
    keeperAssignments?: Prisma.KeeperAssignmentListRelationFilter;
    simulations?: Prisma.MatchupSimulationListRelationFilter;
};
export type FantasyLeagueOrderByWithRelationInput = {
    leagueId?: Prisma.SortOrder;
    yahooLeagueId?: Prisma.SortOrderInput | Prisma.SortOrder;
    name?: Prisma.SortOrderInput | Prisma.SortOrder;
    season?: Prisma.SortOrderInput | Prisma.SortOrder;
    playoffStartWeek?: Prisma.SortOrderInput | Prisma.SortOrder;
    playoffTeams?: Prisma.SortOrderInput | Prisma.SortOrder;
    teamsCount?: Prisma.SortOrderInput | Prisma.SortOrder;
    weeklyAcquisitionLimit?: Prisma.SortOrderInput | Prisma.SortOrder;
    teams?: Prisma.FantasyTeamOrderByRelationAggregateInput;
    rosters?: Prisma.FantasyRosterOrderByRelationAggregateInput;
    matchups?: Prisma.FantasyMatchupOrderByRelationAggregateInput;
    transactions?: Prisma.FantasyTransactionOrderByRelationAggregateInput;
    draftResults?: Prisma.FantasyDraftResultOrderByRelationAggregateInput;
    draftPicksTraded?: Prisma.DraftPickTradedOrderByRelationAggregateInput;
    keeperAssignments?: Prisma.KeeperAssignmentOrderByRelationAggregateInput;
    simulations?: Prisma.MatchupSimulationOrderByRelationAggregateInput;
};
export type FantasyLeagueWhereUniqueInput = Prisma.AtLeast<{
    leagueId?: string;
    yahooLeagueId?: string;
    AND?: Prisma.FantasyLeagueWhereInput | Prisma.FantasyLeagueWhereInput[];
    OR?: Prisma.FantasyLeagueWhereInput[];
    NOT?: Prisma.FantasyLeagueWhereInput | Prisma.FantasyLeagueWhereInput[];
    name?: Prisma.StringNullableFilter<"FantasyLeague"> | string | null;
    season?: Prisma.IntNullableFilter<"FantasyLeague"> | number | null;
    playoffStartWeek?: Prisma.IntNullableFilter<"FantasyLeague"> | number | null;
    playoffTeams?: Prisma.IntNullableFilter<"FantasyLeague"> | number | null;
    teamsCount?: Prisma.IntNullableFilter<"FantasyLeague"> | number | null;
    weeklyAcquisitionLimit?: Prisma.IntNullableFilter<"FantasyLeague"> | number | null;
    teams?: Prisma.FantasyTeamListRelationFilter;
    rosters?: Prisma.FantasyRosterListRelationFilter;
    matchups?: Prisma.FantasyMatchupListRelationFilter;
    transactions?: Prisma.FantasyTransactionListRelationFilter;
    draftResults?: Prisma.FantasyDraftResultListRelationFilter;
    draftPicksTraded?: Prisma.DraftPickTradedListRelationFilter;
    keeperAssignments?: Prisma.KeeperAssignmentListRelationFilter;
    simulations?: Prisma.MatchupSimulationListRelationFilter;
}, "leagueId" | "yahooLeagueId">;
export type FantasyLeagueOrderByWithAggregationInput = {
    leagueId?: Prisma.SortOrder;
    yahooLeagueId?: Prisma.SortOrderInput | Prisma.SortOrder;
    name?: Prisma.SortOrderInput | Prisma.SortOrder;
    season?: Prisma.SortOrderInput | Prisma.SortOrder;
    playoffStartWeek?: Prisma.SortOrderInput | Prisma.SortOrder;
    playoffTeams?: Prisma.SortOrderInput | Prisma.SortOrder;
    teamsCount?: Prisma.SortOrderInput | Prisma.SortOrder;
    weeklyAcquisitionLimit?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.FantasyLeagueCountOrderByAggregateInput;
    _avg?: Prisma.FantasyLeagueAvgOrderByAggregateInput;
    _max?: Prisma.FantasyLeagueMaxOrderByAggregateInput;
    _min?: Prisma.FantasyLeagueMinOrderByAggregateInput;
    _sum?: Prisma.FantasyLeagueSumOrderByAggregateInput;
};
export type FantasyLeagueScalarWhereWithAggregatesInput = {
    AND?: Prisma.FantasyLeagueScalarWhereWithAggregatesInput | Prisma.FantasyLeagueScalarWhereWithAggregatesInput[];
    OR?: Prisma.FantasyLeagueScalarWhereWithAggregatesInput[];
    NOT?: Prisma.FantasyLeagueScalarWhereWithAggregatesInput | Prisma.FantasyLeagueScalarWhereWithAggregatesInput[];
    leagueId?: Prisma.UuidWithAggregatesFilter<"FantasyLeague"> | string;
    yahooLeagueId?: Prisma.StringNullableWithAggregatesFilter<"FantasyLeague"> | string | null;
    name?: Prisma.StringNullableWithAggregatesFilter<"FantasyLeague"> | string | null;
    season?: Prisma.IntNullableWithAggregatesFilter<"FantasyLeague"> | number | null;
    playoffStartWeek?: Prisma.IntNullableWithAggregatesFilter<"FantasyLeague"> | number | null;
    playoffTeams?: Prisma.IntNullableWithAggregatesFilter<"FantasyLeague"> | number | null;
    teamsCount?: Prisma.IntNullableWithAggregatesFilter<"FantasyLeague"> | number | null;
    weeklyAcquisitionLimit?: Prisma.IntNullableWithAggregatesFilter<"FantasyLeague"> | number | null;
};
export type FantasyLeagueCreateInput = {
    leagueId?: string;
    yahooLeagueId?: string | null;
    name?: string | null;
    season?: number | null;
    playoffStartWeek?: number | null;
    playoffTeams?: number | null;
    teamsCount?: number | null;
    weeklyAcquisitionLimit?: number | null;
    teams?: Prisma.FantasyTeamCreateNestedManyWithoutLeagueInput;
    rosters?: Prisma.FantasyRosterCreateNestedManyWithoutLeagueInput;
    matchups?: Prisma.FantasyMatchupCreateNestedManyWithoutLeagueInput;
    transactions?: Prisma.FantasyTransactionCreateNestedManyWithoutLeagueInput;
    draftResults?: Prisma.FantasyDraftResultCreateNestedManyWithoutLeagueInput;
    draftPicksTraded?: Prisma.DraftPickTradedCreateNestedManyWithoutLeagueInput;
    keeperAssignments?: Prisma.KeeperAssignmentCreateNestedManyWithoutLeagueInput;
    simulations?: Prisma.MatchupSimulationCreateNestedManyWithoutLeagueInput;
};
export type FantasyLeagueUncheckedCreateInput = {
    leagueId?: string;
    yahooLeagueId?: string | null;
    name?: string | null;
    season?: number | null;
    playoffStartWeek?: number | null;
    playoffTeams?: number | null;
    teamsCount?: number | null;
    weeklyAcquisitionLimit?: number | null;
    teams?: Prisma.FantasyTeamUncheckedCreateNestedManyWithoutLeagueInput;
    rosters?: Prisma.FantasyRosterUncheckedCreateNestedManyWithoutLeagueInput;
    matchups?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutLeagueInput;
    transactions?: Prisma.FantasyTransactionUncheckedCreateNestedManyWithoutLeagueInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedCreateNestedManyWithoutLeagueInput;
    draftPicksTraded?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutLeagueInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedCreateNestedManyWithoutLeagueInput;
    simulations?: Prisma.MatchupSimulationUncheckedCreateNestedManyWithoutLeagueInput;
};
export type FantasyLeagueUpdateInput = {
    leagueId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooLeagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffStartWeek?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffTeams?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamsCount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weeklyAcquisitionLimit?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teams?: Prisma.FantasyTeamUpdateManyWithoutLeagueNestedInput;
    rosters?: Prisma.FantasyRosterUpdateManyWithoutLeagueNestedInput;
    matchups?: Prisma.FantasyMatchupUpdateManyWithoutLeagueNestedInput;
    transactions?: Prisma.FantasyTransactionUpdateManyWithoutLeagueNestedInput;
    draftResults?: Prisma.FantasyDraftResultUpdateManyWithoutLeagueNestedInput;
    draftPicksTraded?: Prisma.DraftPickTradedUpdateManyWithoutLeagueNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUpdateManyWithoutLeagueNestedInput;
    simulations?: Prisma.MatchupSimulationUpdateManyWithoutLeagueNestedInput;
};
export type FantasyLeagueUncheckedUpdateInput = {
    leagueId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooLeagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffStartWeek?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffTeams?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamsCount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weeklyAcquisitionLimit?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teams?: Prisma.FantasyTeamUncheckedUpdateManyWithoutLeagueNestedInput;
    rosters?: Prisma.FantasyRosterUncheckedUpdateManyWithoutLeagueNestedInput;
    matchups?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutLeagueNestedInput;
    transactions?: Prisma.FantasyTransactionUncheckedUpdateManyWithoutLeagueNestedInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedUpdateManyWithoutLeagueNestedInput;
    draftPicksTraded?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutLeagueNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedUpdateManyWithoutLeagueNestedInput;
    simulations?: Prisma.MatchupSimulationUncheckedUpdateManyWithoutLeagueNestedInput;
};
export type FantasyLeagueCreateManyInput = {
    leagueId?: string;
    yahooLeagueId?: string | null;
    name?: string | null;
    season?: number | null;
    playoffStartWeek?: number | null;
    playoffTeams?: number | null;
    teamsCount?: number | null;
    weeklyAcquisitionLimit?: number | null;
};
export type FantasyLeagueUpdateManyMutationInput = {
    leagueId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooLeagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffStartWeek?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffTeams?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamsCount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weeklyAcquisitionLimit?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type FantasyLeagueUncheckedUpdateManyInput = {
    leagueId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooLeagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffStartWeek?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffTeams?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamsCount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weeklyAcquisitionLimit?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type FantasyLeagueCountOrderByAggregateInput = {
    leagueId?: Prisma.SortOrder;
    yahooLeagueId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    season?: Prisma.SortOrder;
    playoffStartWeek?: Prisma.SortOrder;
    playoffTeams?: Prisma.SortOrder;
    teamsCount?: Prisma.SortOrder;
    weeklyAcquisitionLimit?: Prisma.SortOrder;
};
export type FantasyLeagueAvgOrderByAggregateInput = {
    season?: Prisma.SortOrder;
    playoffStartWeek?: Prisma.SortOrder;
    playoffTeams?: Prisma.SortOrder;
    teamsCount?: Prisma.SortOrder;
    weeklyAcquisitionLimit?: Prisma.SortOrder;
};
export type FantasyLeagueMaxOrderByAggregateInput = {
    leagueId?: Prisma.SortOrder;
    yahooLeagueId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    season?: Prisma.SortOrder;
    playoffStartWeek?: Prisma.SortOrder;
    playoffTeams?: Prisma.SortOrder;
    teamsCount?: Prisma.SortOrder;
    weeklyAcquisitionLimit?: Prisma.SortOrder;
};
export type FantasyLeagueMinOrderByAggregateInput = {
    leagueId?: Prisma.SortOrder;
    yahooLeagueId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    season?: Prisma.SortOrder;
    playoffStartWeek?: Prisma.SortOrder;
    playoffTeams?: Prisma.SortOrder;
    teamsCount?: Prisma.SortOrder;
    weeklyAcquisitionLimit?: Prisma.SortOrder;
};
export type FantasyLeagueSumOrderByAggregateInput = {
    season?: Prisma.SortOrder;
    playoffStartWeek?: Prisma.SortOrder;
    playoffTeams?: Prisma.SortOrder;
    teamsCount?: Prisma.SortOrder;
    weeklyAcquisitionLimit?: Prisma.SortOrder;
};
export type FantasyLeagueNullableScalarRelationFilter = {
    is?: Prisma.FantasyLeagueWhereInput | null;
    isNot?: Prisma.FantasyLeagueWhereInput | null;
};
export type FantasyLeagueCreateNestedOneWithoutTeamsInput = {
    create?: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutTeamsInput, Prisma.FantasyLeagueUncheckedCreateWithoutTeamsInput>;
    connectOrCreate?: Prisma.FantasyLeagueCreateOrConnectWithoutTeamsInput;
    connect?: Prisma.FantasyLeagueWhereUniqueInput;
};
export type FantasyLeagueUpdateOneWithoutTeamsNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutTeamsInput, Prisma.FantasyLeagueUncheckedCreateWithoutTeamsInput>;
    connectOrCreate?: Prisma.FantasyLeagueCreateOrConnectWithoutTeamsInput;
    upsert?: Prisma.FantasyLeagueUpsertWithoutTeamsInput;
    disconnect?: Prisma.FantasyLeagueWhereInput | boolean;
    delete?: Prisma.FantasyLeagueWhereInput | boolean;
    connect?: Prisma.FantasyLeagueWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FantasyLeagueUpdateToOneWithWhereWithoutTeamsInput, Prisma.FantasyLeagueUpdateWithoutTeamsInput>, Prisma.FantasyLeagueUncheckedUpdateWithoutTeamsInput>;
};
export type FantasyLeagueCreateNestedOneWithoutRostersInput = {
    create?: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutRostersInput, Prisma.FantasyLeagueUncheckedCreateWithoutRostersInput>;
    connectOrCreate?: Prisma.FantasyLeagueCreateOrConnectWithoutRostersInput;
    connect?: Prisma.FantasyLeagueWhereUniqueInput;
};
export type FantasyLeagueUpdateOneWithoutRostersNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutRostersInput, Prisma.FantasyLeagueUncheckedCreateWithoutRostersInput>;
    connectOrCreate?: Prisma.FantasyLeagueCreateOrConnectWithoutRostersInput;
    upsert?: Prisma.FantasyLeagueUpsertWithoutRostersInput;
    disconnect?: Prisma.FantasyLeagueWhereInput | boolean;
    delete?: Prisma.FantasyLeagueWhereInput | boolean;
    connect?: Prisma.FantasyLeagueWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FantasyLeagueUpdateToOneWithWhereWithoutRostersInput, Prisma.FantasyLeagueUpdateWithoutRostersInput>, Prisma.FantasyLeagueUncheckedUpdateWithoutRostersInput>;
};
export type FantasyLeagueCreateNestedOneWithoutMatchupsInput = {
    create?: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutMatchupsInput, Prisma.FantasyLeagueUncheckedCreateWithoutMatchupsInput>;
    connectOrCreate?: Prisma.FantasyLeagueCreateOrConnectWithoutMatchupsInput;
    connect?: Prisma.FantasyLeagueWhereUniqueInput;
};
export type FantasyLeagueUpdateOneWithoutMatchupsNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutMatchupsInput, Prisma.FantasyLeagueUncheckedCreateWithoutMatchupsInput>;
    connectOrCreate?: Prisma.FantasyLeagueCreateOrConnectWithoutMatchupsInput;
    upsert?: Prisma.FantasyLeagueUpsertWithoutMatchupsInput;
    disconnect?: Prisma.FantasyLeagueWhereInput | boolean;
    delete?: Prisma.FantasyLeagueWhereInput | boolean;
    connect?: Prisma.FantasyLeagueWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FantasyLeagueUpdateToOneWithWhereWithoutMatchupsInput, Prisma.FantasyLeagueUpdateWithoutMatchupsInput>, Prisma.FantasyLeagueUncheckedUpdateWithoutMatchupsInput>;
};
export type FantasyLeagueCreateNestedOneWithoutTransactionsInput = {
    create?: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutTransactionsInput, Prisma.FantasyLeagueUncheckedCreateWithoutTransactionsInput>;
    connectOrCreate?: Prisma.FantasyLeagueCreateOrConnectWithoutTransactionsInput;
    connect?: Prisma.FantasyLeagueWhereUniqueInput;
};
export type FantasyLeagueUpdateOneWithoutTransactionsNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutTransactionsInput, Prisma.FantasyLeagueUncheckedCreateWithoutTransactionsInput>;
    connectOrCreate?: Prisma.FantasyLeagueCreateOrConnectWithoutTransactionsInput;
    upsert?: Prisma.FantasyLeagueUpsertWithoutTransactionsInput;
    disconnect?: Prisma.FantasyLeagueWhereInput | boolean;
    delete?: Prisma.FantasyLeagueWhereInput | boolean;
    connect?: Prisma.FantasyLeagueWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FantasyLeagueUpdateToOneWithWhereWithoutTransactionsInput, Prisma.FantasyLeagueUpdateWithoutTransactionsInput>, Prisma.FantasyLeagueUncheckedUpdateWithoutTransactionsInput>;
};
export type FantasyLeagueCreateNestedOneWithoutDraftResultsInput = {
    create?: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutDraftResultsInput, Prisma.FantasyLeagueUncheckedCreateWithoutDraftResultsInput>;
    connectOrCreate?: Prisma.FantasyLeagueCreateOrConnectWithoutDraftResultsInput;
    connect?: Prisma.FantasyLeagueWhereUniqueInput;
};
export type FantasyLeagueUpdateOneWithoutDraftResultsNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutDraftResultsInput, Prisma.FantasyLeagueUncheckedCreateWithoutDraftResultsInput>;
    connectOrCreate?: Prisma.FantasyLeagueCreateOrConnectWithoutDraftResultsInput;
    upsert?: Prisma.FantasyLeagueUpsertWithoutDraftResultsInput;
    disconnect?: Prisma.FantasyLeagueWhereInput | boolean;
    delete?: Prisma.FantasyLeagueWhereInput | boolean;
    connect?: Prisma.FantasyLeagueWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FantasyLeagueUpdateToOneWithWhereWithoutDraftResultsInput, Prisma.FantasyLeagueUpdateWithoutDraftResultsInput>, Prisma.FantasyLeagueUncheckedUpdateWithoutDraftResultsInput>;
};
export type FantasyLeagueCreateNestedOneWithoutDraftPicksTradedInput = {
    create?: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutDraftPicksTradedInput, Prisma.FantasyLeagueUncheckedCreateWithoutDraftPicksTradedInput>;
    connectOrCreate?: Prisma.FantasyLeagueCreateOrConnectWithoutDraftPicksTradedInput;
    connect?: Prisma.FantasyLeagueWhereUniqueInput;
};
export type FantasyLeagueUpdateOneWithoutDraftPicksTradedNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutDraftPicksTradedInput, Prisma.FantasyLeagueUncheckedCreateWithoutDraftPicksTradedInput>;
    connectOrCreate?: Prisma.FantasyLeagueCreateOrConnectWithoutDraftPicksTradedInput;
    upsert?: Prisma.FantasyLeagueUpsertWithoutDraftPicksTradedInput;
    disconnect?: Prisma.FantasyLeagueWhereInput | boolean;
    delete?: Prisma.FantasyLeagueWhereInput | boolean;
    connect?: Prisma.FantasyLeagueWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FantasyLeagueUpdateToOneWithWhereWithoutDraftPicksTradedInput, Prisma.FantasyLeagueUpdateWithoutDraftPicksTradedInput>, Prisma.FantasyLeagueUncheckedUpdateWithoutDraftPicksTradedInput>;
};
export type FantasyLeagueCreateNestedOneWithoutKeeperAssignmentsInput = {
    create?: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutKeeperAssignmentsInput, Prisma.FantasyLeagueUncheckedCreateWithoutKeeperAssignmentsInput>;
    connectOrCreate?: Prisma.FantasyLeagueCreateOrConnectWithoutKeeperAssignmentsInput;
    connect?: Prisma.FantasyLeagueWhereUniqueInput;
};
export type FantasyLeagueUpdateOneWithoutKeeperAssignmentsNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutKeeperAssignmentsInput, Prisma.FantasyLeagueUncheckedCreateWithoutKeeperAssignmentsInput>;
    connectOrCreate?: Prisma.FantasyLeagueCreateOrConnectWithoutKeeperAssignmentsInput;
    upsert?: Prisma.FantasyLeagueUpsertWithoutKeeperAssignmentsInput;
    disconnect?: Prisma.FantasyLeagueWhereInput | boolean;
    delete?: Prisma.FantasyLeagueWhereInput | boolean;
    connect?: Prisma.FantasyLeagueWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FantasyLeagueUpdateToOneWithWhereWithoutKeeperAssignmentsInput, Prisma.FantasyLeagueUpdateWithoutKeeperAssignmentsInput>, Prisma.FantasyLeagueUncheckedUpdateWithoutKeeperAssignmentsInput>;
};
export type FantasyLeagueCreateNestedOneWithoutSimulationsInput = {
    create?: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutSimulationsInput, Prisma.FantasyLeagueUncheckedCreateWithoutSimulationsInput>;
    connectOrCreate?: Prisma.FantasyLeagueCreateOrConnectWithoutSimulationsInput;
    connect?: Prisma.FantasyLeagueWhereUniqueInput;
};
export type FantasyLeagueUpdateOneWithoutSimulationsNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutSimulationsInput, Prisma.FantasyLeagueUncheckedCreateWithoutSimulationsInput>;
    connectOrCreate?: Prisma.FantasyLeagueCreateOrConnectWithoutSimulationsInput;
    upsert?: Prisma.FantasyLeagueUpsertWithoutSimulationsInput;
    disconnect?: Prisma.FantasyLeagueWhereInput | boolean;
    delete?: Prisma.FantasyLeagueWhereInput | boolean;
    connect?: Prisma.FantasyLeagueWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FantasyLeagueUpdateToOneWithWhereWithoutSimulationsInput, Prisma.FantasyLeagueUpdateWithoutSimulationsInput>, Prisma.FantasyLeagueUncheckedUpdateWithoutSimulationsInput>;
};
export type FantasyLeagueCreateWithoutTeamsInput = {
    leagueId?: string;
    yahooLeagueId?: string | null;
    name?: string | null;
    season?: number | null;
    playoffStartWeek?: number | null;
    playoffTeams?: number | null;
    teamsCount?: number | null;
    weeklyAcquisitionLimit?: number | null;
    rosters?: Prisma.FantasyRosterCreateNestedManyWithoutLeagueInput;
    matchups?: Prisma.FantasyMatchupCreateNestedManyWithoutLeagueInput;
    transactions?: Prisma.FantasyTransactionCreateNestedManyWithoutLeagueInput;
    draftResults?: Prisma.FantasyDraftResultCreateNestedManyWithoutLeagueInput;
    draftPicksTraded?: Prisma.DraftPickTradedCreateNestedManyWithoutLeagueInput;
    keeperAssignments?: Prisma.KeeperAssignmentCreateNestedManyWithoutLeagueInput;
    simulations?: Prisma.MatchupSimulationCreateNestedManyWithoutLeagueInput;
};
export type FantasyLeagueUncheckedCreateWithoutTeamsInput = {
    leagueId?: string;
    yahooLeagueId?: string | null;
    name?: string | null;
    season?: number | null;
    playoffStartWeek?: number | null;
    playoffTeams?: number | null;
    teamsCount?: number | null;
    weeklyAcquisitionLimit?: number | null;
    rosters?: Prisma.FantasyRosterUncheckedCreateNestedManyWithoutLeagueInput;
    matchups?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutLeagueInput;
    transactions?: Prisma.FantasyTransactionUncheckedCreateNestedManyWithoutLeagueInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedCreateNestedManyWithoutLeagueInput;
    draftPicksTraded?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutLeagueInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedCreateNestedManyWithoutLeagueInput;
    simulations?: Prisma.MatchupSimulationUncheckedCreateNestedManyWithoutLeagueInput;
};
export type FantasyLeagueCreateOrConnectWithoutTeamsInput = {
    where: Prisma.FantasyLeagueWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutTeamsInput, Prisma.FantasyLeagueUncheckedCreateWithoutTeamsInput>;
};
export type FantasyLeagueUpsertWithoutTeamsInput = {
    update: Prisma.XOR<Prisma.FantasyLeagueUpdateWithoutTeamsInput, Prisma.FantasyLeagueUncheckedUpdateWithoutTeamsInput>;
    create: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutTeamsInput, Prisma.FantasyLeagueUncheckedCreateWithoutTeamsInput>;
    where?: Prisma.FantasyLeagueWhereInput;
};
export type FantasyLeagueUpdateToOneWithWhereWithoutTeamsInput = {
    where?: Prisma.FantasyLeagueWhereInput;
    data: Prisma.XOR<Prisma.FantasyLeagueUpdateWithoutTeamsInput, Prisma.FantasyLeagueUncheckedUpdateWithoutTeamsInput>;
};
export type FantasyLeagueUpdateWithoutTeamsInput = {
    leagueId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooLeagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffStartWeek?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffTeams?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamsCount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weeklyAcquisitionLimit?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    rosters?: Prisma.FantasyRosterUpdateManyWithoutLeagueNestedInput;
    matchups?: Prisma.FantasyMatchupUpdateManyWithoutLeagueNestedInput;
    transactions?: Prisma.FantasyTransactionUpdateManyWithoutLeagueNestedInput;
    draftResults?: Prisma.FantasyDraftResultUpdateManyWithoutLeagueNestedInput;
    draftPicksTraded?: Prisma.DraftPickTradedUpdateManyWithoutLeagueNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUpdateManyWithoutLeagueNestedInput;
    simulations?: Prisma.MatchupSimulationUpdateManyWithoutLeagueNestedInput;
};
export type FantasyLeagueUncheckedUpdateWithoutTeamsInput = {
    leagueId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooLeagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffStartWeek?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffTeams?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamsCount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weeklyAcquisitionLimit?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    rosters?: Prisma.FantasyRosterUncheckedUpdateManyWithoutLeagueNestedInput;
    matchups?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutLeagueNestedInput;
    transactions?: Prisma.FantasyTransactionUncheckedUpdateManyWithoutLeagueNestedInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedUpdateManyWithoutLeagueNestedInput;
    draftPicksTraded?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutLeagueNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedUpdateManyWithoutLeagueNestedInput;
    simulations?: Prisma.MatchupSimulationUncheckedUpdateManyWithoutLeagueNestedInput;
};
export type FantasyLeagueCreateWithoutRostersInput = {
    leagueId?: string;
    yahooLeagueId?: string | null;
    name?: string | null;
    season?: number | null;
    playoffStartWeek?: number | null;
    playoffTeams?: number | null;
    teamsCount?: number | null;
    weeklyAcquisitionLimit?: number | null;
    teams?: Prisma.FantasyTeamCreateNestedManyWithoutLeagueInput;
    matchups?: Prisma.FantasyMatchupCreateNestedManyWithoutLeagueInput;
    transactions?: Prisma.FantasyTransactionCreateNestedManyWithoutLeagueInput;
    draftResults?: Prisma.FantasyDraftResultCreateNestedManyWithoutLeagueInput;
    draftPicksTraded?: Prisma.DraftPickTradedCreateNestedManyWithoutLeagueInput;
    keeperAssignments?: Prisma.KeeperAssignmentCreateNestedManyWithoutLeagueInput;
    simulations?: Prisma.MatchupSimulationCreateNestedManyWithoutLeagueInput;
};
export type FantasyLeagueUncheckedCreateWithoutRostersInput = {
    leagueId?: string;
    yahooLeagueId?: string | null;
    name?: string | null;
    season?: number | null;
    playoffStartWeek?: number | null;
    playoffTeams?: number | null;
    teamsCount?: number | null;
    weeklyAcquisitionLimit?: number | null;
    teams?: Prisma.FantasyTeamUncheckedCreateNestedManyWithoutLeagueInput;
    matchups?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutLeagueInput;
    transactions?: Prisma.FantasyTransactionUncheckedCreateNestedManyWithoutLeagueInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedCreateNestedManyWithoutLeagueInput;
    draftPicksTraded?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutLeagueInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedCreateNestedManyWithoutLeagueInput;
    simulations?: Prisma.MatchupSimulationUncheckedCreateNestedManyWithoutLeagueInput;
};
export type FantasyLeagueCreateOrConnectWithoutRostersInput = {
    where: Prisma.FantasyLeagueWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutRostersInput, Prisma.FantasyLeagueUncheckedCreateWithoutRostersInput>;
};
export type FantasyLeagueUpsertWithoutRostersInput = {
    update: Prisma.XOR<Prisma.FantasyLeagueUpdateWithoutRostersInput, Prisma.FantasyLeagueUncheckedUpdateWithoutRostersInput>;
    create: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutRostersInput, Prisma.FantasyLeagueUncheckedCreateWithoutRostersInput>;
    where?: Prisma.FantasyLeagueWhereInput;
};
export type FantasyLeagueUpdateToOneWithWhereWithoutRostersInput = {
    where?: Prisma.FantasyLeagueWhereInput;
    data: Prisma.XOR<Prisma.FantasyLeagueUpdateWithoutRostersInput, Prisma.FantasyLeagueUncheckedUpdateWithoutRostersInput>;
};
export type FantasyLeagueUpdateWithoutRostersInput = {
    leagueId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooLeagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffStartWeek?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffTeams?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamsCount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weeklyAcquisitionLimit?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teams?: Prisma.FantasyTeamUpdateManyWithoutLeagueNestedInput;
    matchups?: Prisma.FantasyMatchupUpdateManyWithoutLeagueNestedInput;
    transactions?: Prisma.FantasyTransactionUpdateManyWithoutLeagueNestedInput;
    draftResults?: Prisma.FantasyDraftResultUpdateManyWithoutLeagueNestedInput;
    draftPicksTraded?: Prisma.DraftPickTradedUpdateManyWithoutLeagueNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUpdateManyWithoutLeagueNestedInput;
    simulations?: Prisma.MatchupSimulationUpdateManyWithoutLeagueNestedInput;
};
export type FantasyLeagueUncheckedUpdateWithoutRostersInput = {
    leagueId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooLeagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffStartWeek?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffTeams?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamsCount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weeklyAcquisitionLimit?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teams?: Prisma.FantasyTeamUncheckedUpdateManyWithoutLeagueNestedInput;
    matchups?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutLeagueNestedInput;
    transactions?: Prisma.FantasyTransactionUncheckedUpdateManyWithoutLeagueNestedInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedUpdateManyWithoutLeagueNestedInput;
    draftPicksTraded?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutLeagueNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedUpdateManyWithoutLeagueNestedInput;
    simulations?: Prisma.MatchupSimulationUncheckedUpdateManyWithoutLeagueNestedInput;
};
export type FantasyLeagueCreateWithoutMatchupsInput = {
    leagueId?: string;
    yahooLeagueId?: string | null;
    name?: string | null;
    season?: number | null;
    playoffStartWeek?: number | null;
    playoffTeams?: number | null;
    teamsCount?: number | null;
    weeklyAcquisitionLimit?: number | null;
    teams?: Prisma.FantasyTeamCreateNestedManyWithoutLeagueInput;
    rosters?: Prisma.FantasyRosterCreateNestedManyWithoutLeagueInput;
    transactions?: Prisma.FantasyTransactionCreateNestedManyWithoutLeagueInput;
    draftResults?: Prisma.FantasyDraftResultCreateNestedManyWithoutLeagueInput;
    draftPicksTraded?: Prisma.DraftPickTradedCreateNestedManyWithoutLeagueInput;
    keeperAssignments?: Prisma.KeeperAssignmentCreateNestedManyWithoutLeagueInput;
    simulations?: Prisma.MatchupSimulationCreateNestedManyWithoutLeagueInput;
};
export type FantasyLeagueUncheckedCreateWithoutMatchupsInput = {
    leagueId?: string;
    yahooLeagueId?: string | null;
    name?: string | null;
    season?: number | null;
    playoffStartWeek?: number | null;
    playoffTeams?: number | null;
    teamsCount?: number | null;
    weeklyAcquisitionLimit?: number | null;
    teams?: Prisma.FantasyTeamUncheckedCreateNestedManyWithoutLeagueInput;
    rosters?: Prisma.FantasyRosterUncheckedCreateNestedManyWithoutLeagueInput;
    transactions?: Prisma.FantasyTransactionUncheckedCreateNestedManyWithoutLeagueInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedCreateNestedManyWithoutLeagueInput;
    draftPicksTraded?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutLeagueInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedCreateNestedManyWithoutLeagueInput;
    simulations?: Prisma.MatchupSimulationUncheckedCreateNestedManyWithoutLeagueInput;
};
export type FantasyLeagueCreateOrConnectWithoutMatchupsInput = {
    where: Prisma.FantasyLeagueWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutMatchupsInput, Prisma.FantasyLeagueUncheckedCreateWithoutMatchupsInput>;
};
export type FantasyLeagueUpsertWithoutMatchupsInput = {
    update: Prisma.XOR<Prisma.FantasyLeagueUpdateWithoutMatchupsInput, Prisma.FantasyLeagueUncheckedUpdateWithoutMatchupsInput>;
    create: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutMatchupsInput, Prisma.FantasyLeagueUncheckedCreateWithoutMatchupsInput>;
    where?: Prisma.FantasyLeagueWhereInput;
};
export type FantasyLeagueUpdateToOneWithWhereWithoutMatchupsInput = {
    where?: Prisma.FantasyLeagueWhereInput;
    data: Prisma.XOR<Prisma.FantasyLeagueUpdateWithoutMatchupsInput, Prisma.FantasyLeagueUncheckedUpdateWithoutMatchupsInput>;
};
export type FantasyLeagueUpdateWithoutMatchupsInput = {
    leagueId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooLeagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffStartWeek?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffTeams?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamsCount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weeklyAcquisitionLimit?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teams?: Prisma.FantasyTeamUpdateManyWithoutLeagueNestedInput;
    rosters?: Prisma.FantasyRosterUpdateManyWithoutLeagueNestedInput;
    transactions?: Prisma.FantasyTransactionUpdateManyWithoutLeagueNestedInput;
    draftResults?: Prisma.FantasyDraftResultUpdateManyWithoutLeagueNestedInput;
    draftPicksTraded?: Prisma.DraftPickTradedUpdateManyWithoutLeagueNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUpdateManyWithoutLeagueNestedInput;
    simulations?: Prisma.MatchupSimulationUpdateManyWithoutLeagueNestedInput;
};
export type FantasyLeagueUncheckedUpdateWithoutMatchupsInput = {
    leagueId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooLeagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffStartWeek?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffTeams?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamsCount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weeklyAcquisitionLimit?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teams?: Prisma.FantasyTeamUncheckedUpdateManyWithoutLeagueNestedInput;
    rosters?: Prisma.FantasyRosterUncheckedUpdateManyWithoutLeagueNestedInput;
    transactions?: Prisma.FantasyTransactionUncheckedUpdateManyWithoutLeagueNestedInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedUpdateManyWithoutLeagueNestedInput;
    draftPicksTraded?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutLeagueNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedUpdateManyWithoutLeagueNestedInput;
    simulations?: Prisma.MatchupSimulationUncheckedUpdateManyWithoutLeagueNestedInput;
};
export type FantasyLeagueCreateWithoutTransactionsInput = {
    leagueId?: string;
    yahooLeagueId?: string | null;
    name?: string | null;
    season?: number | null;
    playoffStartWeek?: number | null;
    playoffTeams?: number | null;
    teamsCount?: number | null;
    weeklyAcquisitionLimit?: number | null;
    teams?: Prisma.FantasyTeamCreateNestedManyWithoutLeagueInput;
    rosters?: Prisma.FantasyRosterCreateNestedManyWithoutLeagueInput;
    matchups?: Prisma.FantasyMatchupCreateNestedManyWithoutLeagueInput;
    draftResults?: Prisma.FantasyDraftResultCreateNestedManyWithoutLeagueInput;
    draftPicksTraded?: Prisma.DraftPickTradedCreateNestedManyWithoutLeagueInput;
    keeperAssignments?: Prisma.KeeperAssignmentCreateNestedManyWithoutLeagueInput;
    simulations?: Prisma.MatchupSimulationCreateNestedManyWithoutLeagueInput;
};
export type FantasyLeagueUncheckedCreateWithoutTransactionsInput = {
    leagueId?: string;
    yahooLeagueId?: string | null;
    name?: string | null;
    season?: number | null;
    playoffStartWeek?: number | null;
    playoffTeams?: number | null;
    teamsCount?: number | null;
    weeklyAcquisitionLimit?: number | null;
    teams?: Prisma.FantasyTeamUncheckedCreateNestedManyWithoutLeagueInput;
    rosters?: Prisma.FantasyRosterUncheckedCreateNestedManyWithoutLeagueInput;
    matchups?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutLeagueInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedCreateNestedManyWithoutLeagueInput;
    draftPicksTraded?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutLeagueInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedCreateNestedManyWithoutLeagueInput;
    simulations?: Prisma.MatchupSimulationUncheckedCreateNestedManyWithoutLeagueInput;
};
export type FantasyLeagueCreateOrConnectWithoutTransactionsInput = {
    where: Prisma.FantasyLeagueWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutTransactionsInput, Prisma.FantasyLeagueUncheckedCreateWithoutTransactionsInput>;
};
export type FantasyLeagueUpsertWithoutTransactionsInput = {
    update: Prisma.XOR<Prisma.FantasyLeagueUpdateWithoutTransactionsInput, Prisma.FantasyLeagueUncheckedUpdateWithoutTransactionsInput>;
    create: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutTransactionsInput, Prisma.FantasyLeagueUncheckedCreateWithoutTransactionsInput>;
    where?: Prisma.FantasyLeagueWhereInput;
};
export type FantasyLeagueUpdateToOneWithWhereWithoutTransactionsInput = {
    where?: Prisma.FantasyLeagueWhereInput;
    data: Prisma.XOR<Prisma.FantasyLeagueUpdateWithoutTransactionsInput, Prisma.FantasyLeagueUncheckedUpdateWithoutTransactionsInput>;
};
export type FantasyLeagueUpdateWithoutTransactionsInput = {
    leagueId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooLeagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffStartWeek?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffTeams?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamsCount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weeklyAcquisitionLimit?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teams?: Prisma.FantasyTeamUpdateManyWithoutLeagueNestedInput;
    rosters?: Prisma.FantasyRosterUpdateManyWithoutLeagueNestedInput;
    matchups?: Prisma.FantasyMatchupUpdateManyWithoutLeagueNestedInput;
    draftResults?: Prisma.FantasyDraftResultUpdateManyWithoutLeagueNestedInput;
    draftPicksTraded?: Prisma.DraftPickTradedUpdateManyWithoutLeagueNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUpdateManyWithoutLeagueNestedInput;
    simulations?: Prisma.MatchupSimulationUpdateManyWithoutLeagueNestedInput;
};
export type FantasyLeagueUncheckedUpdateWithoutTransactionsInput = {
    leagueId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooLeagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffStartWeek?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffTeams?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamsCount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weeklyAcquisitionLimit?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teams?: Prisma.FantasyTeamUncheckedUpdateManyWithoutLeagueNestedInput;
    rosters?: Prisma.FantasyRosterUncheckedUpdateManyWithoutLeagueNestedInput;
    matchups?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutLeagueNestedInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedUpdateManyWithoutLeagueNestedInput;
    draftPicksTraded?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutLeagueNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedUpdateManyWithoutLeagueNestedInput;
    simulations?: Prisma.MatchupSimulationUncheckedUpdateManyWithoutLeagueNestedInput;
};
export type FantasyLeagueCreateWithoutDraftResultsInput = {
    leagueId?: string;
    yahooLeagueId?: string | null;
    name?: string | null;
    season?: number | null;
    playoffStartWeek?: number | null;
    playoffTeams?: number | null;
    teamsCount?: number | null;
    weeklyAcquisitionLimit?: number | null;
    teams?: Prisma.FantasyTeamCreateNestedManyWithoutLeagueInput;
    rosters?: Prisma.FantasyRosterCreateNestedManyWithoutLeagueInput;
    matchups?: Prisma.FantasyMatchupCreateNestedManyWithoutLeagueInput;
    transactions?: Prisma.FantasyTransactionCreateNestedManyWithoutLeagueInput;
    draftPicksTraded?: Prisma.DraftPickTradedCreateNestedManyWithoutLeagueInput;
    keeperAssignments?: Prisma.KeeperAssignmentCreateNestedManyWithoutLeagueInput;
    simulations?: Prisma.MatchupSimulationCreateNestedManyWithoutLeagueInput;
};
export type FantasyLeagueUncheckedCreateWithoutDraftResultsInput = {
    leagueId?: string;
    yahooLeagueId?: string | null;
    name?: string | null;
    season?: number | null;
    playoffStartWeek?: number | null;
    playoffTeams?: number | null;
    teamsCount?: number | null;
    weeklyAcquisitionLimit?: number | null;
    teams?: Prisma.FantasyTeamUncheckedCreateNestedManyWithoutLeagueInput;
    rosters?: Prisma.FantasyRosterUncheckedCreateNestedManyWithoutLeagueInput;
    matchups?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutLeagueInput;
    transactions?: Prisma.FantasyTransactionUncheckedCreateNestedManyWithoutLeagueInput;
    draftPicksTraded?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutLeagueInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedCreateNestedManyWithoutLeagueInput;
    simulations?: Prisma.MatchupSimulationUncheckedCreateNestedManyWithoutLeagueInput;
};
export type FantasyLeagueCreateOrConnectWithoutDraftResultsInput = {
    where: Prisma.FantasyLeagueWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutDraftResultsInput, Prisma.FantasyLeagueUncheckedCreateWithoutDraftResultsInput>;
};
export type FantasyLeagueUpsertWithoutDraftResultsInput = {
    update: Prisma.XOR<Prisma.FantasyLeagueUpdateWithoutDraftResultsInput, Prisma.FantasyLeagueUncheckedUpdateWithoutDraftResultsInput>;
    create: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutDraftResultsInput, Prisma.FantasyLeagueUncheckedCreateWithoutDraftResultsInput>;
    where?: Prisma.FantasyLeagueWhereInput;
};
export type FantasyLeagueUpdateToOneWithWhereWithoutDraftResultsInput = {
    where?: Prisma.FantasyLeagueWhereInput;
    data: Prisma.XOR<Prisma.FantasyLeagueUpdateWithoutDraftResultsInput, Prisma.FantasyLeagueUncheckedUpdateWithoutDraftResultsInput>;
};
export type FantasyLeagueUpdateWithoutDraftResultsInput = {
    leagueId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooLeagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffStartWeek?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffTeams?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamsCount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weeklyAcquisitionLimit?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teams?: Prisma.FantasyTeamUpdateManyWithoutLeagueNestedInput;
    rosters?: Prisma.FantasyRosterUpdateManyWithoutLeagueNestedInput;
    matchups?: Prisma.FantasyMatchupUpdateManyWithoutLeagueNestedInput;
    transactions?: Prisma.FantasyTransactionUpdateManyWithoutLeagueNestedInput;
    draftPicksTraded?: Prisma.DraftPickTradedUpdateManyWithoutLeagueNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUpdateManyWithoutLeagueNestedInput;
    simulations?: Prisma.MatchupSimulationUpdateManyWithoutLeagueNestedInput;
};
export type FantasyLeagueUncheckedUpdateWithoutDraftResultsInput = {
    leagueId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooLeagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffStartWeek?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffTeams?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamsCount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weeklyAcquisitionLimit?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teams?: Prisma.FantasyTeamUncheckedUpdateManyWithoutLeagueNestedInput;
    rosters?: Prisma.FantasyRosterUncheckedUpdateManyWithoutLeagueNestedInput;
    matchups?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutLeagueNestedInput;
    transactions?: Prisma.FantasyTransactionUncheckedUpdateManyWithoutLeagueNestedInput;
    draftPicksTraded?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutLeagueNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedUpdateManyWithoutLeagueNestedInput;
    simulations?: Prisma.MatchupSimulationUncheckedUpdateManyWithoutLeagueNestedInput;
};
export type FantasyLeagueCreateWithoutDraftPicksTradedInput = {
    leagueId?: string;
    yahooLeagueId?: string | null;
    name?: string | null;
    season?: number | null;
    playoffStartWeek?: number | null;
    playoffTeams?: number | null;
    teamsCount?: number | null;
    weeklyAcquisitionLimit?: number | null;
    teams?: Prisma.FantasyTeamCreateNestedManyWithoutLeagueInput;
    rosters?: Prisma.FantasyRosterCreateNestedManyWithoutLeagueInput;
    matchups?: Prisma.FantasyMatchupCreateNestedManyWithoutLeagueInput;
    transactions?: Prisma.FantasyTransactionCreateNestedManyWithoutLeagueInput;
    draftResults?: Prisma.FantasyDraftResultCreateNestedManyWithoutLeagueInput;
    keeperAssignments?: Prisma.KeeperAssignmentCreateNestedManyWithoutLeagueInput;
    simulations?: Prisma.MatchupSimulationCreateNestedManyWithoutLeagueInput;
};
export type FantasyLeagueUncheckedCreateWithoutDraftPicksTradedInput = {
    leagueId?: string;
    yahooLeagueId?: string | null;
    name?: string | null;
    season?: number | null;
    playoffStartWeek?: number | null;
    playoffTeams?: number | null;
    teamsCount?: number | null;
    weeklyAcquisitionLimit?: number | null;
    teams?: Prisma.FantasyTeamUncheckedCreateNestedManyWithoutLeagueInput;
    rosters?: Prisma.FantasyRosterUncheckedCreateNestedManyWithoutLeagueInput;
    matchups?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutLeagueInput;
    transactions?: Prisma.FantasyTransactionUncheckedCreateNestedManyWithoutLeagueInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedCreateNestedManyWithoutLeagueInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedCreateNestedManyWithoutLeagueInput;
    simulations?: Prisma.MatchupSimulationUncheckedCreateNestedManyWithoutLeagueInput;
};
export type FantasyLeagueCreateOrConnectWithoutDraftPicksTradedInput = {
    where: Prisma.FantasyLeagueWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutDraftPicksTradedInput, Prisma.FantasyLeagueUncheckedCreateWithoutDraftPicksTradedInput>;
};
export type FantasyLeagueUpsertWithoutDraftPicksTradedInput = {
    update: Prisma.XOR<Prisma.FantasyLeagueUpdateWithoutDraftPicksTradedInput, Prisma.FantasyLeagueUncheckedUpdateWithoutDraftPicksTradedInput>;
    create: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutDraftPicksTradedInput, Prisma.FantasyLeagueUncheckedCreateWithoutDraftPicksTradedInput>;
    where?: Prisma.FantasyLeagueWhereInput;
};
export type FantasyLeagueUpdateToOneWithWhereWithoutDraftPicksTradedInput = {
    where?: Prisma.FantasyLeagueWhereInput;
    data: Prisma.XOR<Prisma.FantasyLeagueUpdateWithoutDraftPicksTradedInput, Prisma.FantasyLeagueUncheckedUpdateWithoutDraftPicksTradedInput>;
};
export type FantasyLeagueUpdateWithoutDraftPicksTradedInput = {
    leagueId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooLeagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffStartWeek?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffTeams?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamsCount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weeklyAcquisitionLimit?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teams?: Prisma.FantasyTeamUpdateManyWithoutLeagueNestedInput;
    rosters?: Prisma.FantasyRosterUpdateManyWithoutLeagueNestedInput;
    matchups?: Prisma.FantasyMatchupUpdateManyWithoutLeagueNestedInput;
    transactions?: Prisma.FantasyTransactionUpdateManyWithoutLeagueNestedInput;
    draftResults?: Prisma.FantasyDraftResultUpdateManyWithoutLeagueNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUpdateManyWithoutLeagueNestedInput;
    simulations?: Prisma.MatchupSimulationUpdateManyWithoutLeagueNestedInput;
};
export type FantasyLeagueUncheckedUpdateWithoutDraftPicksTradedInput = {
    leagueId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooLeagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffStartWeek?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffTeams?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamsCount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weeklyAcquisitionLimit?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teams?: Prisma.FantasyTeamUncheckedUpdateManyWithoutLeagueNestedInput;
    rosters?: Prisma.FantasyRosterUncheckedUpdateManyWithoutLeagueNestedInput;
    matchups?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutLeagueNestedInput;
    transactions?: Prisma.FantasyTransactionUncheckedUpdateManyWithoutLeagueNestedInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedUpdateManyWithoutLeagueNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedUpdateManyWithoutLeagueNestedInput;
    simulations?: Prisma.MatchupSimulationUncheckedUpdateManyWithoutLeagueNestedInput;
};
export type FantasyLeagueCreateWithoutKeeperAssignmentsInput = {
    leagueId?: string;
    yahooLeagueId?: string | null;
    name?: string | null;
    season?: number | null;
    playoffStartWeek?: number | null;
    playoffTeams?: number | null;
    teamsCount?: number | null;
    weeklyAcquisitionLimit?: number | null;
    teams?: Prisma.FantasyTeamCreateNestedManyWithoutLeagueInput;
    rosters?: Prisma.FantasyRosterCreateNestedManyWithoutLeagueInput;
    matchups?: Prisma.FantasyMatchupCreateNestedManyWithoutLeagueInput;
    transactions?: Prisma.FantasyTransactionCreateNestedManyWithoutLeagueInput;
    draftResults?: Prisma.FantasyDraftResultCreateNestedManyWithoutLeagueInput;
    draftPicksTraded?: Prisma.DraftPickTradedCreateNestedManyWithoutLeagueInput;
    simulations?: Prisma.MatchupSimulationCreateNestedManyWithoutLeagueInput;
};
export type FantasyLeagueUncheckedCreateWithoutKeeperAssignmentsInput = {
    leagueId?: string;
    yahooLeagueId?: string | null;
    name?: string | null;
    season?: number | null;
    playoffStartWeek?: number | null;
    playoffTeams?: number | null;
    teamsCount?: number | null;
    weeklyAcquisitionLimit?: number | null;
    teams?: Prisma.FantasyTeamUncheckedCreateNestedManyWithoutLeagueInput;
    rosters?: Prisma.FantasyRosterUncheckedCreateNestedManyWithoutLeagueInput;
    matchups?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutLeagueInput;
    transactions?: Prisma.FantasyTransactionUncheckedCreateNestedManyWithoutLeagueInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedCreateNestedManyWithoutLeagueInput;
    draftPicksTraded?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutLeagueInput;
    simulations?: Prisma.MatchupSimulationUncheckedCreateNestedManyWithoutLeagueInput;
};
export type FantasyLeagueCreateOrConnectWithoutKeeperAssignmentsInput = {
    where: Prisma.FantasyLeagueWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutKeeperAssignmentsInput, Prisma.FantasyLeagueUncheckedCreateWithoutKeeperAssignmentsInput>;
};
export type FantasyLeagueUpsertWithoutKeeperAssignmentsInput = {
    update: Prisma.XOR<Prisma.FantasyLeagueUpdateWithoutKeeperAssignmentsInput, Prisma.FantasyLeagueUncheckedUpdateWithoutKeeperAssignmentsInput>;
    create: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutKeeperAssignmentsInput, Prisma.FantasyLeagueUncheckedCreateWithoutKeeperAssignmentsInput>;
    where?: Prisma.FantasyLeagueWhereInput;
};
export type FantasyLeagueUpdateToOneWithWhereWithoutKeeperAssignmentsInput = {
    where?: Prisma.FantasyLeagueWhereInput;
    data: Prisma.XOR<Prisma.FantasyLeagueUpdateWithoutKeeperAssignmentsInput, Prisma.FantasyLeagueUncheckedUpdateWithoutKeeperAssignmentsInput>;
};
export type FantasyLeagueUpdateWithoutKeeperAssignmentsInput = {
    leagueId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooLeagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffStartWeek?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffTeams?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamsCount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weeklyAcquisitionLimit?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teams?: Prisma.FantasyTeamUpdateManyWithoutLeagueNestedInput;
    rosters?: Prisma.FantasyRosterUpdateManyWithoutLeagueNestedInput;
    matchups?: Prisma.FantasyMatchupUpdateManyWithoutLeagueNestedInput;
    transactions?: Prisma.FantasyTransactionUpdateManyWithoutLeagueNestedInput;
    draftResults?: Prisma.FantasyDraftResultUpdateManyWithoutLeagueNestedInput;
    draftPicksTraded?: Prisma.DraftPickTradedUpdateManyWithoutLeagueNestedInput;
    simulations?: Prisma.MatchupSimulationUpdateManyWithoutLeagueNestedInput;
};
export type FantasyLeagueUncheckedUpdateWithoutKeeperAssignmentsInput = {
    leagueId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooLeagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffStartWeek?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffTeams?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamsCount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weeklyAcquisitionLimit?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teams?: Prisma.FantasyTeamUncheckedUpdateManyWithoutLeagueNestedInput;
    rosters?: Prisma.FantasyRosterUncheckedUpdateManyWithoutLeagueNestedInput;
    matchups?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutLeagueNestedInput;
    transactions?: Prisma.FantasyTransactionUncheckedUpdateManyWithoutLeagueNestedInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedUpdateManyWithoutLeagueNestedInput;
    draftPicksTraded?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutLeagueNestedInput;
    simulations?: Prisma.MatchupSimulationUncheckedUpdateManyWithoutLeagueNestedInput;
};
export type FantasyLeagueCreateWithoutSimulationsInput = {
    leagueId?: string;
    yahooLeagueId?: string | null;
    name?: string | null;
    season?: number | null;
    playoffStartWeek?: number | null;
    playoffTeams?: number | null;
    teamsCount?: number | null;
    weeklyAcquisitionLimit?: number | null;
    teams?: Prisma.FantasyTeamCreateNestedManyWithoutLeagueInput;
    rosters?: Prisma.FantasyRosterCreateNestedManyWithoutLeagueInput;
    matchups?: Prisma.FantasyMatchupCreateNestedManyWithoutLeagueInput;
    transactions?: Prisma.FantasyTransactionCreateNestedManyWithoutLeagueInput;
    draftResults?: Prisma.FantasyDraftResultCreateNestedManyWithoutLeagueInput;
    draftPicksTraded?: Prisma.DraftPickTradedCreateNestedManyWithoutLeagueInput;
    keeperAssignments?: Prisma.KeeperAssignmentCreateNestedManyWithoutLeagueInput;
};
export type FantasyLeagueUncheckedCreateWithoutSimulationsInput = {
    leagueId?: string;
    yahooLeagueId?: string | null;
    name?: string | null;
    season?: number | null;
    playoffStartWeek?: number | null;
    playoffTeams?: number | null;
    teamsCount?: number | null;
    weeklyAcquisitionLimit?: number | null;
    teams?: Prisma.FantasyTeamUncheckedCreateNestedManyWithoutLeagueInput;
    rosters?: Prisma.FantasyRosterUncheckedCreateNestedManyWithoutLeagueInput;
    matchups?: Prisma.FantasyMatchupUncheckedCreateNestedManyWithoutLeagueInput;
    transactions?: Prisma.FantasyTransactionUncheckedCreateNestedManyWithoutLeagueInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedCreateNestedManyWithoutLeagueInput;
    draftPicksTraded?: Prisma.DraftPickTradedUncheckedCreateNestedManyWithoutLeagueInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedCreateNestedManyWithoutLeagueInput;
};
export type FantasyLeagueCreateOrConnectWithoutSimulationsInput = {
    where: Prisma.FantasyLeagueWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutSimulationsInput, Prisma.FantasyLeagueUncheckedCreateWithoutSimulationsInput>;
};
export type FantasyLeagueUpsertWithoutSimulationsInput = {
    update: Prisma.XOR<Prisma.FantasyLeagueUpdateWithoutSimulationsInput, Prisma.FantasyLeagueUncheckedUpdateWithoutSimulationsInput>;
    create: Prisma.XOR<Prisma.FantasyLeagueCreateWithoutSimulationsInput, Prisma.FantasyLeagueUncheckedCreateWithoutSimulationsInput>;
    where?: Prisma.FantasyLeagueWhereInput;
};
export type FantasyLeagueUpdateToOneWithWhereWithoutSimulationsInput = {
    where?: Prisma.FantasyLeagueWhereInput;
    data: Prisma.XOR<Prisma.FantasyLeagueUpdateWithoutSimulationsInput, Prisma.FantasyLeagueUncheckedUpdateWithoutSimulationsInput>;
};
export type FantasyLeagueUpdateWithoutSimulationsInput = {
    leagueId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooLeagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffStartWeek?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffTeams?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamsCount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weeklyAcquisitionLimit?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teams?: Prisma.FantasyTeamUpdateManyWithoutLeagueNestedInput;
    rosters?: Prisma.FantasyRosterUpdateManyWithoutLeagueNestedInput;
    matchups?: Prisma.FantasyMatchupUpdateManyWithoutLeagueNestedInput;
    transactions?: Prisma.FantasyTransactionUpdateManyWithoutLeagueNestedInput;
    draftResults?: Prisma.FantasyDraftResultUpdateManyWithoutLeagueNestedInput;
    draftPicksTraded?: Prisma.DraftPickTradedUpdateManyWithoutLeagueNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUpdateManyWithoutLeagueNestedInput;
};
export type FantasyLeagueUncheckedUpdateWithoutSimulationsInput = {
    leagueId?: Prisma.StringFieldUpdateOperationsInput | string;
    yahooLeagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffStartWeek?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    playoffTeams?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamsCount?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weeklyAcquisitionLimit?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teams?: Prisma.FantasyTeamUncheckedUpdateManyWithoutLeagueNestedInput;
    rosters?: Prisma.FantasyRosterUncheckedUpdateManyWithoutLeagueNestedInput;
    matchups?: Prisma.FantasyMatchupUncheckedUpdateManyWithoutLeagueNestedInput;
    transactions?: Prisma.FantasyTransactionUncheckedUpdateManyWithoutLeagueNestedInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedUpdateManyWithoutLeagueNestedInput;
    draftPicksTraded?: Prisma.DraftPickTradedUncheckedUpdateManyWithoutLeagueNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedUpdateManyWithoutLeagueNestedInput;
};
export type FantasyLeagueCountOutputType = {
    teams: number;
    rosters: number;
    matchups: number;
    transactions: number;
    draftResults: number;
    draftPicksTraded: number;
    keeperAssignments: number;
    simulations: number;
};
export type FantasyLeagueCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    teams?: boolean | FantasyLeagueCountOutputTypeCountTeamsArgs;
    rosters?: boolean | FantasyLeagueCountOutputTypeCountRostersArgs;
    matchups?: boolean | FantasyLeagueCountOutputTypeCountMatchupsArgs;
    transactions?: boolean | FantasyLeagueCountOutputTypeCountTransactionsArgs;
    draftResults?: boolean | FantasyLeagueCountOutputTypeCountDraftResultsArgs;
    draftPicksTraded?: boolean | FantasyLeagueCountOutputTypeCountDraftPicksTradedArgs;
    keeperAssignments?: boolean | FantasyLeagueCountOutputTypeCountKeeperAssignmentsArgs;
    simulations?: boolean | FantasyLeagueCountOutputTypeCountSimulationsArgs;
};
export type FantasyLeagueCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyLeagueCountOutputTypeSelect<ExtArgs> | null;
};
export type FantasyLeagueCountOutputTypeCountTeamsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyTeamWhereInput;
};
export type FantasyLeagueCountOutputTypeCountRostersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyRosterWhereInput;
};
export type FantasyLeagueCountOutputTypeCountMatchupsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyMatchupWhereInput;
};
export type FantasyLeagueCountOutputTypeCountTransactionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyTransactionWhereInput;
};
export type FantasyLeagueCountOutputTypeCountDraftResultsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyDraftResultWhereInput;
};
export type FantasyLeagueCountOutputTypeCountDraftPicksTradedArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DraftPickTradedWhereInput;
};
export type FantasyLeagueCountOutputTypeCountKeeperAssignmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.KeeperAssignmentWhereInput;
};
export type FantasyLeagueCountOutputTypeCountSimulationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MatchupSimulationWhereInput;
};
export type FantasyLeagueSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    leagueId?: boolean;
    yahooLeagueId?: boolean;
    name?: boolean;
    season?: boolean;
    playoffStartWeek?: boolean;
    playoffTeams?: boolean;
    teamsCount?: boolean;
    weeklyAcquisitionLimit?: boolean;
    teams?: boolean | Prisma.FantasyLeague$teamsArgs<ExtArgs>;
    rosters?: boolean | Prisma.FantasyLeague$rostersArgs<ExtArgs>;
    matchups?: boolean | Prisma.FantasyLeague$matchupsArgs<ExtArgs>;
    transactions?: boolean | Prisma.FantasyLeague$transactionsArgs<ExtArgs>;
    draftResults?: boolean | Prisma.FantasyLeague$draftResultsArgs<ExtArgs>;
    draftPicksTraded?: boolean | Prisma.FantasyLeague$draftPicksTradedArgs<ExtArgs>;
    keeperAssignments?: boolean | Prisma.FantasyLeague$keeperAssignmentsArgs<ExtArgs>;
    simulations?: boolean | Prisma.FantasyLeague$simulationsArgs<ExtArgs>;
    _count?: boolean | Prisma.FantasyLeagueCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["fantasyLeague"]>;
export type FantasyLeagueSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    leagueId?: boolean;
    yahooLeagueId?: boolean;
    name?: boolean;
    season?: boolean;
    playoffStartWeek?: boolean;
    playoffTeams?: boolean;
    teamsCount?: boolean;
    weeklyAcquisitionLimit?: boolean;
}, ExtArgs["result"]["fantasyLeague"]>;
export type FantasyLeagueSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    leagueId?: boolean;
    yahooLeagueId?: boolean;
    name?: boolean;
    season?: boolean;
    playoffStartWeek?: boolean;
    playoffTeams?: boolean;
    teamsCount?: boolean;
    weeklyAcquisitionLimit?: boolean;
}, ExtArgs["result"]["fantasyLeague"]>;
export type FantasyLeagueSelectScalar = {
    leagueId?: boolean;
    yahooLeagueId?: boolean;
    name?: boolean;
    season?: boolean;
    playoffStartWeek?: boolean;
    playoffTeams?: boolean;
    teamsCount?: boolean;
    weeklyAcquisitionLimit?: boolean;
};
export type FantasyLeagueOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"leagueId" | "yahooLeagueId" | "name" | "season" | "playoffStartWeek" | "playoffTeams" | "teamsCount" | "weeklyAcquisitionLimit", ExtArgs["result"]["fantasyLeague"]>;
export type FantasyLeagueInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    teams?: boolean | Prisma.FantasyLeague$teamsArgs<ExtArgs>;
    rosters?: boolean | Prisma.FantasyLeague$rostersArgs<ExtArgs>;
    matchups?: boolean | Prisma.FantasyLeague$matchupsArgs<ExtArgs>;
    transactions?: boolean | Prisma.FantasyLeague$transactionsArgs<ExtArgs>;
    draftResults?: boolean | Prisma.FantasyLeague$draftResultsArgs<ExtArgs>;
    draftPicksTraded?: boolean | Prisma.FantasyLeague$draftPicksTradedArgs<ExtArgs>;
    keeperAssignments?: boolean | Prisma.FantasyLeague$keeperAssignmentsArgs<ExtArgs>;
    simulations?: boolean | Prisma.FantasyLeague$simulationsArgs<ExtArgs>;
    _count?: boolean | Prisma.FantasyLeagueCountOutputTypeDefaultArgs<ExtArgs>;
};
export type FantasyLeagueIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type FantasyLeagueIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $FantasyLeaguePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "FantasyLeague";
    objects: {
        teams: Prisma.$FantasyTeamPayload<ExtArgs>[];
        rosters: Prisma.$FantasyRosterPayload<ExtArgs>[];
        matchups: Prisma.$FantasyMatchupPayload<ExtArgs>[];
        transactions: Prisma.$FantasyTransactionPayload<ExtArgs>[];
        draftResults: Prisma.$FantasyDraftResultPayload<ExtArgs>[];
        draftPicksTraded: Prisma.$DraftPickTradedPayload<ExtArgs>[];
        keeperAssignments: Prisma.$KeeperAssignmentPayload<ExtArgs>[];
        simulations: Prisma.$MatchupSimulationPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        leagueId: string;
        yahooLeagueId: string | null;
        name: string | null;
        season: number | null;
        playoffStartWeek: number | null;
        playoffTeams: number | null;
        teamsCount: number | null;
        weeklyAcquisitionLimit: number | null;
    }, ExtArgs["result"]["fantasyLeague"]>;
    composites: {};
};
export type FantasyLeagueGetPayload<S extends boolean | null | undefined | FantasyLeagueDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$FantasyLeaguePayload, S>;
export type FantasyLeagueCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<FantasyLeagueFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: FantasyLeagueCountAggregateInputType | true;
};
export interface FantasyLeagueDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['FantasyLeague'];
        meta: {
            name: 'FantasyLeague';
        };
    };
    findUnique<T extends FantasyLeagueFindUniqueArgs>(args: Prisma.SelectSubset<T, FantasyLeagueFindUniqueArgs<ExtArgs>>): Prisma.Prisma__FantasyLeagueClient<runtime.Types.Result.GetResult<Prisma.$FantasyLeaguePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends FantasyLeagueFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, FantasyLeagueFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__FantasyLeagueClient<runtime.Types.Result.GetResult<Prisma.$FantasyLeaguePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends FantasyLeagueFindFirstArgs>(args?: Prisma.SelectSubset<T, FantasyLeagueFindFirstArgs<ExtArgs>>): Prisma.Prisma__FantasyLeagueClient<runtime.Types.Result.GetResult<Prisma.$FantasyLeaguePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends FantasyLeagueFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, FantasyLeagueFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__FantasyLeagueClient<runtime.Types.Result.GetResult<Prisma.$FantasyLeaguePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends FantasyLeagueFindManyArgs>(args?: Prisma.SelectSubset<T, FantasyLeagueFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyLeaguePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends FantasyLeagueCreateArgs>(args: Prisma.SelectSubset<T, FantasyLeagueCreateArgs<ExtArgs>>): Prisma.Prisma__FantasyLeagueClient<runtime.Types.Result.GetResult<Prisma.$FantasyLeaguePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends FantasyLeagueCreateManyArgs>(args?: Prisma.SelectSubset<T, FantasyLeagueCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends FantasyLeagueCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, FantasyLeagueCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyLeaguePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends FantasyLeagueDeleteArgs>(args: Prisma.SelectSubset<T, FantasyLeagueDeleteArgs<ExtArgs>>): Prisma.Prisma__FantasyLeagueClient<runtime.Types.Result.GetResult<Prisma.$FantasyLeaguePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends FantasyLeagueUpdateArgs>(args: Prisma.SelectSubset<T, FantasyLeagueUpdateArgs<ExtArgs>>): Prisma.Prisma__FantasyLeagueClient<runtime.Types.Result.GetResult<Prisma.$FantasyLeaguePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends FantasyLeagueDeleteManyArgs>(args?: Prisma.SelectSubset<T, FantasyLeagueDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends FantasyLeagueUpdateManyArgs>(args: Prisma.SelectSubset<T, FantasyLeagueUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends FantasyLeagueUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, FantasyLeagueUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyLeaguePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends FantasyLeagueUpsertArgs>(args: Prisma.SelectSubset<T, FantasyLeagueUpsertArgs<ExtArgs>>): Prisma.Prisma__FantasyLeagueClient<runtime.Types.Result.GetResult<Prisma.$FantasyLeaguePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends FantasyLeagueCountArgs>(args?: Prisma.Subset<T, FantasyLeagueCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], FantasyLeagueCountAggregateOutputType> : number>;
    aggregate<T extends FantasyLeagueAggregateArgs>(args: Prisma.Subset<T, FantasyLeagueAggregateArgs>): Prisma.PrismaPromise<GetFantasyLeagueAggregateType<T>>;
    groupBy<T extends FantasyLeagueGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: FantasyLeagueGroupByArgs['orderBy'];
    } : {
        orderBy?: FantasyLeagueGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, FantasyLeagueGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFantasyLeagueGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: FantasyLeagueFieldRefs;
}
export interface Prisma__FantasyLeagueClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    teams<T extends Prisma.FantasyLeague$teamsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyLeague$teamsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyTeamPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    rosters<T extends Prisma.FantasyLeague$rostersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyLeague$rostersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyRosterPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    matchups<T extends Prisma.FantasyLeague$matchupsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyLeague$matchupsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyMatchupPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    transactions<T extends Prisma.FantasyLeague$transactionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyLeague$transactionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyTransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    draftResults<T extends Prisma.FantasyLeague$draftResultsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyLeague$draftResultsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyDraftResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    draftPicksTraded<T extends Prisma.FantasyLeague$draftPicksTradedArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyLeague$draftPicksTradedArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DraftPickTradedPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    keeperAssignments<T extends Prisma.FantasyLeague$keeperAssignmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyLeague$keeperAssignmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$KeeperAssignmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    simulations<T extends Prisma.FantasyLeague$simulationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyLeague$simulationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MatchupSimulationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface FantasyLeagueFieldRefs {
    readonly leagueId: Prisma.FieldRef<"FantasyLeague", 'String'>;
    readonly yahooLeagueId: Prisma.FieldRef<"FantasyLeague", 'String'>;
    readonly name: Prisma.FieldRef<"FantasyLeague", 'String'>;
    readonly season: Prisma.FieldRef<"FantasyLeague", 'Int'>;
    readonly playoffStartWeek: Prisma.FieldRef<"FantasyLeague", 'Int'>;
    readonly playoffTeams: Prisma.FieldRef<"FantasyLeague", 'Int'>;
    readonly teamsCount: Prisma.FieldRef<"FantasyLeague", 'Int'>;
    readonly weeklyAcquisitionLimit: Prisma.FieldRef<"FantasyLeague", 'Int'>;
}
export type FantasyLeagueFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyLeagueSelect<ExtArgs> | null;
    omit?: Prisma.FantasyLeagueOmit<ExtArgs> | null;
    include?: Prisma.FantasyLeagueInclude<ExtArgs> | null;
    where: Prisma.FantasyLeagueWhereUniqueInput;
};
export type FantasyLeagueFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyLeagueSelect<ExtArgs> | null;
    omit?: Prisma.FantasyLeagueOmit<ExtArgs> | null;
    include?: Prisma.FantasyLeagueInclude<ExtArgs> | null;
    where: Prisma.FantasyLeagueWhereUniqueInput;
};
export type FantasyLeagueFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyLeagueSelect<ExtArgs> | null;
    omit?: Prisma.FantasyLeagueOmit<ExtArgs> | null;
    include?: Prisma.FantasyLeagueInclude<ExtArgs> | null;
    where?: Prisma.FantasyLeagueWhereInput;
    orderBy?: Prisma.FantasyLeagueOrderByWithRelationInput | Prisma.FantasyLeagueOrderByWithRelationInput[];
    cursor?: Prisma.FantasyLeagueWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FantasyLeagueScalarFieldEnum | Prisma.FantasyLeagueScalarFieldEnum[];
};
export type FantasyLeagueFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyLeagueSelect<ExtArgs> | null;
    omit?: Prisma.FantasyLeagueOmit<ExtArgs> | null;
    include?: Prisma.FantasyLeagueInclude<ExtArgs> | null;
    where?: Prisma.FantasyLeagueWhereInput;
    orderBy?: Prisma.FantasyLeagueOrderByWithRelationInput | Prisma.FantasyLeagueOrderByWithRelationInput[];
    cursor?: Prisma.FantasyLeagueWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FantasyLeagueScalarFieldEnum | Prisma.FantasyLeagueScalarFieldEnum[];
};
export type FantasyLeagueFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyLeagueSelect<ExtArgs> | null;
    omit?: Prisma.FantasyLeagueOmit<ExtArgs> | null;
    include?: Prisma.FantasyLeagueInclude<ExtArgs> | null;
    where?: Prisma.FantasyLeagueWhereInput;
    orderBy?: Prisma.FantasyLeagueOrderByWithRelationInput | Prisma.FantasyLeagueOrderByWithRelationInput[];
    cursor?: Prisma.FantasyLeagueWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FantasyLeagueScalarFieldEnum | Prisma.FantasyLeagueScalarFieldEnum[];
};
export type FantasyLeagueCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyLeagueSelect<ExtArgs> | null;
    omit?: Prisma.FantasyLeagueOmit<ExtArgs> | null;
    include?: Prisma.FantasyLeagueInclude<ExtArgs> | null;
    data?: Prisma.XOR<Prisma.FantasyLeagueCreateInput, Prisma.FantasyLeagueUncheckedCreateInput>;
};
export type FantasyLeagueCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.FantasyLeagueCreateManyInput | Prisma.FantasyLeagueCreateManyInput[];
    skipDuplicates?: boolean;
};
export type FantasyLeagueCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyLeagueSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FantasyLeagueOmit<ExtArgs> | null;
    data: Prisma.FantasyLeagueCreateManyInput | Prisma.FantasyLeagueCreateManyInput[];
    skipDuplicates?: boolean;
};
export type FantasyLeagueUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyLeagueSelect<ExtArgs> | null;
    omit?: Prisma.FantasyLeagueOmit<ExtArgs> | null;
    include?: Prisma.FantasyLeagueInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FantasyLeagueUpdateInput, Prisma.FantasyLeagueUncheckedUpdateInput>;
    where: Prisma.FantasyLeagueWhereUniqueInput;
};
export type FantasyLeagueUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.FantasyLeagueUpdateManyMutationInput, Prisma.FantasyLeagueUncheckedUpdateManyInput>;
    where?: Prisma.FantasyLeagueWhereInput;
    limit?: number;
};
export type FantasyLeagueUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyLeagueSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FantasyLeagueOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FantasyLeagueUpdateManyMutationInput, Prisma.FantasyLeagueUncheckedUpdateManyInput>;
    where?: Prisma.FantasyLeagueWhereInput;
    limit?: number;
};
export type FantasyLeagueUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyLeagueSelect<ExtArgs> | null;
    omit?: Prisma.FantasyLeagueOmit<ExtArgs> | null;
    include?: Prisma.FantasyLeagueInclude<ExtArgs> | null;
    where: Prisma.FantasyLeagueWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyLeagueCreateInput, Prisma.FantasyLeagueUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.FantasyLeagueUpdateInput, Prisma.FantasyLeagueUncheckedUpdateInput>;
};
export type FantasyLeagueDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyLeagueSelect<ExtArgs> | null;
    omit?: Prisma.FantasyLeagueOmit<ExtArgs> | null;
    include?: Prisma.FantasyLeagueInclude<ExtArgs> | null;
    where: Prisma.FantasyLeagueWhereUniqueInput;
};
export type FantasyLeagueDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyLeagueWhereInput;
    limit?: number;
};
export type FantasyLeague$teamsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FantasyLeague$rostersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FantasyLeague$matchupsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FantasyLeague$transactionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FantasyLeague$draftResultsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FantasyLeague$draftPicksTradedArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FantasyLeague$keeperAssignmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FantasyLeague$simulationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FantasyLeagueDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyLeagueSelect<ExtArgs> | null;
    omit?: Prisma.FantasyLeagueOmit<ExtArgs> | null;
    include?: Prisma.FantasyLeagueInclude<ExtArgs> | null;
};
export {};
