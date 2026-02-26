import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type MlbPlayerModel = runtime.Types.Result.DefaultSelection<Prisma.$MlbPlayerPayload>;
export type AggregateMlbPlayer = {
    _count: MlbPlayerCountAggregateOutputType | null;
    _avg: MlbPlayerAvgAggregateOutputType | null;
    _sum: MlbPlayerSumAggregateOutputType | null;
    _min: MlbPlayerMinAggregateOutputType | null;
    _max: MlbPlayerMaxAggregateOutputType | null;
};
export type MlbPlayerAvgAggregateOutputType = {
    playerId: number | null;
};
export type MlbPlayerSumAggregateOutputType = {
    playerId: number | null;
};
export type MlbPlayerMinAggregateOutputType = {
    playerId: number | null;
    retrosheetId: string | null;
    mlbId: string | null;
    firstName: string | null;
    lastName: string | null;
    bats: string | null;
    throws: string | null;
    birthDate: Date | null;
    debutDate: Date | null;
};
export type MlbPlayerMaxAggregateOutputType = {
    playerId: number | null;
    retrosheetId: string | null;
    mlbId: string | null;
    firstName: string | null;
    lastName: string | null;
    bats: string | null;
    throws: string | null;
    birthDate: Date | null;
    debutDate: Date | null;
};
export type MlbPlayerCountAggregateOutputType = {
    playerId: number;
    retrosheetId: number;
    mlbId: number;
    firstName: number;
    lastName: number;
    bats: number;
    throws: number;
    birthDate: number;
    debutDate: number;
    _all: number;
};
export type MlbPlayerAvgAggregateInputType = {
    playerId?: true;
};
export type MlbPlayerSumAggregateInputType = {
    playerId?: true;
};
export type MlbPlayerMinAggregateInputType = {
    playerId?: true;
    retrosheetId?: true;
    mlbId?: true;
    firstName?: true;
    lastName?: true;
    bats?: true;
    throws?: true;
    birthDate?: true;
    debutDate?: true;
};
export type MlbPlayerMaxAggregateInputType = {
    playerId?: true;
    retrosheetId?: true;
    mlbId?: true;
    firstName?: true;
    lastName?: true;
    bats?: true;
    throws?: true;
    birthDate?: true;
    debutDate?: true;
};
export type MlbPlayerCountAggregateInputType = {
    playerId?: true;
    retrosheetId?: true;
    mlbId?: true;
    firstName?: true;
    lastName?: true;
    bats?: true;
    throws?: true;
    birthDate?: true;
    debutDate?: true;
    _all?: true;
};
export type MlbPlayerAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MlbPlayerWhereInput;
    orderBy?: Prisma.MlbPlayerOrderByWithRelationInput | Prisma.MlbPlayerOrderByWithRelationInput[];
    cursor?: Prisma.MlbPlayerWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | MlbPlayerCountAggregateInputType;
    _avg?: MlbPlayerAvgAggregateInputType;
    _sum?: MlbPlayerSumAggregateInputType;
    _min?: MlbPlayerMinAggregateInputType;
    _max?: MlbPlayerMaxAggregateInputType;
};
export type GetMlbPlayerAggregateType<T extends MlbPlayerAggregateArgs> = {
    [P in keyof T & keyof AggregateMlbPlayer]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMlbPlayer[P]> : Prisma.GetScalarType<T[P], AggregateMlbPlayer[P]>;
};
export type MlbPlayerGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MlbPlayerWhereInput;
    orderBy?: Prisma.MlbPlayerOrderByWithAggregationInput | Prisma.MlbPlayerOrderByWithAggregationInput[];
    by: Prisma.MlbPlayerScalarFieldEnum[] | Prisma.MlbPlayerScalarFieldEnum;
    having?: Prisma.MlbPlayerScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MlbPlayerCountAggregateInputType | true;
    _avg?: MlbPlayerAvgAggregateInputType;
    _sum?: MlbPlayerSumAggregateInputType;
    _min?: MlbPlayerMinAggregateInputType;
    _max?: MlbPlayerMaxAggregateInputType;
};
export type MlbPlayerGroupByOutputType = {
    playerId: number;
    retrosheetId: string | null;
    mlbId: string | null;
    firstName: string | null;
    lastName: string | null;
    bats: string | null;
    throws: string | null;
    birthDate: Date | null;
    debutDate: Date | null;
    _count: MlbPlayerCountAggregateOutputType | null;
    _avg: MlbPlayerAvgAggregateOutputType | null;
    _sum: MlbPlayerSumAggregateOutputType | null;
    _min: MlbPlayerMinAggregateOutputType | null;
    _max: MlbPlayerMaxAggregateOutputType | null;
};
type GetMlbPlayerGroupByPayload<T extends MlbPlayerGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MlbPlayerGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MlbPlayerGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MlbPlayerGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MlbPlayerGroupByOutputType[P]>;
}>>;
export type MlbPlayerWhereInput = {
    AND?: Prisma.MlbPlayerWhereInput | Prisma.MlbPlayerWhereInput[];
    OR?: Prisma.MlbPlayerWhereInput[];
    NOT?: Prisma.MlbPlayerWhereInput | Prisma.MlbPlayerWhereInput[];
    playerId?: Prisma.IntFilter<"MlbPlayer"> | number;
    retrosheetId?: Prisma.StringNullableFilter<"MlbPlayer"> | string | null;
    mlbId?: Prisma.StringNullableFilter<"MlbPlayer"> | string | null;
    firstName?: Prisma.StringNullableFilter<"MlbPlayer"> | string | null;
    lastName?: Prisma.StringNullableFilter<"MlbPlayer"> | string | null;
    bats?: Prisma.StringNullableFilter<"MlbPlayer"> | string | null;
    throws?: Prisma.StringNullableFilter<"MlbPlayer"> | string | null;
    birthDate?: Prisma.DateTimeNullableFilter<"MlbPlayer"> | Date | string | null;
    debutDate?: Prisma.DateTimeNullableFilter<"MlbPlayer"> | Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatListRelationFilter;
    pitchingStats?: Prisma.MlbPitchingGameStatListRelationFilter;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionListRelationFilter;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionListRelationFilter;
    fantasyRosters?: Prisma.FantasyRosterListRelationFilter;
    transactions?: Prisma.FantasyTransactionListRelationFilter;
    draftResults?: Prisma.FantasyDraftResultListRelationFilter;
    keeperAssignments?: Prisma.KeeperAssignmentListRelationFilter;
    playerIdMaps?: Prisma.PlayerIdMapListRelationFilter;
};
export type MlbPlayerOrderByWithRelationInput = {
    playerId?: Prisma.SortOrder;
    retrosheetId?: Prisma.SortOrderInput | Prisma.SortOrder;
    mlbId?: Prisma.SortOrderInput | Prisma.SortOrder;
    firstName?: Prisma.SortOrderInput | Prisma.SortOrder;
    lastName?: Prisma.SortOrderInput | Prisma.SortOrder;
    bats?: Prisma.SortOrderInput | Prisma.SortOrder;
    throws?: Prisma.SortOrderInput | Prisma.SortOrder;
    birthDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    debutDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    battingStats?: Prisma.MlbBattingGameStatOrderByRelationAggregateInput;
    pitchingStats?: Prisma.MlbPitchingGameStatOrderByRelationAggregateInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionOrderByRelationAggregateInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionOrderByRelationAggregateInput;
    fantasyRosters?: Prisma.FantasyRosterOrderByRelationAggregateInput;
    transactions?: Prisma.FantasyTransactionOrderByRelationAggregateInput;
    draftResults?: Prisma.FantasyDraftResultOrderByRelationAggregateInput;
    keeperAssignments?: Prisma.KeeperAssignmentOrderByRelationAggregateInput;
    playerIdMaps?: Prisma.PlayerIdMapOrderByRelationAggregateInput;
};
export type MlbPlayerWhereUniqueInput = Prisma.AtLeast<{
    playerId?: number;
    retrosheetId?: string;
    AND?: Prisma.MlbPlayerWhereInput | Prisma.MlbPlayerWhereInput[];
    OR?: Prisma.MlbPlayerWhereInput[];
    NOT?: Prisma.MlbPlayerWhereInput | Prisma.MlbPlayerWhereInput[];
    mlbId?: Prisma.StringNullableFilter<"MlbPlayer"> | string | null;
    firstName?: Prisma.StringNullableFilter<"MlbPlayer"> | string | null;
    lastName?: Prisma.StringNullableFilter<"MlbPlayer"> | string | null;
    bats?: Prisma.StringNullableFilter<"MlbPlayer"> | string | null;
    throws?: Prisma.StringNullableFilter<"MlbPlayer"> | string | null;
    birthDate?: Prisma.DateTimeNullableFilter<"MlbPlayer"> | Date | string | null;
    debutDate?: Prisma.DateTimeNullableFilter<"MlbPlayer"> | Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatListRelationFilter;
    pitchingStats?: Prisma.MlbPitchingGameStatListRelationFilter;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionListRelationFilter;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionListRelationFilter;
    fantasyRosters?: Prisma.FantasyRosterListRelationFilter;
    transactions?: Prisma.FantasyTransactionListRelationFilter;
    draftResults?: Prisma.FantasyDraftResultListRelationFilter;
    keeperAssignments?: Prisma.KeeperAssignmentListRelationFilter;
    playerIdMaps?: Prisma.PlayerIdMapListRelationFilter;
}, "playerId" | "retrosheetId">;
export type MlbPlayerOrderByWithAggregationInput = {
    playerId?: Prisma.SortOrder;
    retrosheetId?: Prisma.SortOrderInput | Prisma.SortOrder;
    mlbId?: Prisma.SortOrderInput | Prisma.SortOrder;
    firstName?: Prisma.SortOrderInput | Prisma.SortOrder;
    lastName?: Prisma.SortOrderInput | Prisma.SortOrder;
    bats?: Prisma.SortOrderInput | Prisma.SortOrder;
    throws?: Prisma.SortOrderInput | Prisma.SortOrder;
    birthDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    debutDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.MlbPlayerCountOrderByAggregateInput;
    _avg?: Prisma.MlbPlayerAvgOrderByAggregateInput;
    _max?: Prisma.MlbPlayerMaxOrderByAggregateInput;
    _min?: Prisma.MlbPlayerMinOrderByAggregateInput;
    _sum?: Prisma.MlbPlayerSumOrderByAggregateInput;
};
export type MlbPlayerScalarWhereWithAggregatesInput = {
    AND?: Prisma.MlbPlayerScalarWhereWithAggregatesInput | Prisma.MlbPlayerScalarWhereWithAggregatesInput[];
    OR?: Prisma.MlbPlayerScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MlbPlayerScalarWhereWithAggregatesInput | Prisma.MlbPlayerScalarWhereWithAggregatesInput[];
    playerId?: Prisma.IntWithAggregatesFilter<"MlbPlayer"> | number;
    retrosheetId?: Prisma.StringNullableWithAggregatesFilter<"MlbPlayer"> | string | null;
    mlbId?: Prisma.StringNullableWithAggregatesFilter<"MlbPlayer"> | string | null;
    firstName?: Prisma.StringNullableWithAggregatesFilter<"MlbPlayer"> | string | null;
    lastName?: Prisma.StringNullableWithAggregatesFilter<"MlbPlayer"> | string | null;
    bats?: Prisma.StringNullableWithAggregatesFilter<"MlbPlayer"> | string | null;
    throws?: Prisma.StringNullableWithAggregatesFilter<"MlbPlayer"> | string | null;
    birthDate?: Prisma.DateTimeNullableWithAggregatesFilter<"MlbPlayer"> | Date | string | null;
    debutDate?: Prisma.DateTimeNullableWithAggregatesFilter<"MlbPlayer"> | Date | string | null;
};
export type MlbPlayerCreateInput = {
    retrosheetId?: string | null;
    mlbId?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    bats?: string | null;
    throws?: string | null;
    birthDate?: Date | string | null;
    debutDate?: Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatCreateNestedManyWithoutPlayerInput;
    pitchingStats?: Prisma.MlbPitchingGameStatCreateNestedManyWithoutPlayerInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionCreateNestedManyWithoutPlayerInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionCreateNestedManyWithoutPlayerInput;
    fantasyRosters?: Prisma.FantasyRosterCreateNestedManyWithoutPlayerInput;
    transactions?: Prisma.FantasyTransactionCreateNestedManyWithoutPlayerInput;
    draftResults?: Prisma.FantasyDraftResultCreateNestedManyWithoutPlayerInput;
    keeperAssignments?: Prisma.KeeperAssignmentCreateNestedManyWithoutPlayerInput;
    playerIdMaps?: Prisma.PlayerIdMapCreateNestedManyWithoutPlayerInput;
};
export type MlbPlayerUncheckedCreateInput = {
    playerId?: number;
    retrosheetId?: string | null;
    mlbId?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    bats?: string | null;
    throws?: string | null;
    birthDate?: Date | string | null;
    debutDate?: Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatUncheckedCreateNestedManyWithoutPlayerInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedCreateNestedManyWithoutPlayerInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionUncheckedCreateNestedManyWithoutPlayerInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionUncheckedCreateNestedManyWithoutPlayerInput;
    fantasyRosters?: Prisma.FantasyRosterUncheckedCreateNestedManyWithoutPlayerInput;
    transactions?: Prisma.FantasyTransactionUncheckedCreateNestedManyWithoutPlayerInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedCreateNestedManyWithoutPlayerInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedCreateNestedManyWithoutPlayerInput;
    playerIdMaps?: Prisma.PlayerIdMapUncheckedCreateNestedManyWithoutPlayerInput;
};
export type MlbPlayerUpdateInput = {
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lastName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bats?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    throws?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    birthDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    debutDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatUpdateManyWithoutPlayerNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUpdateManyWithoutPlayerNestedInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionUpdateManyWithoutPlayerNestedInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionUpdateManyWithoutPlayerNestedInput;
    fantasyRosters?: Prisma.FantasyRosterUpdateManyWithoutPlayerNestedInput;
    transactions?: Prisma.FantasyTransactionUpdateManyWithoutPlayerNestedInput;
    draftResults?: Prisma.FantasyDraftResultUpdateManyWithoutPlayerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUpdateManyWithoutPlayerNestedInput;
    playerIdMaps?: Prisma.PlayerIdMapUpdateManyWithoutPlayerNestedInput;
};
export type MlbPlayerUncheckedUpdateInput = {
    playerId?: Prisma.IntFieldUpdateOperationsInput | number;
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lastName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bats?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    throws?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    birthDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    debutDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatUncheckedUpdateManyWithoutPlayerNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedUpdateManyWithoutPlayerNestedInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionUncheckedUpdateManyWithoutPlayerNestedInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionUncheckedUpdateManyWithoutPlayerNestedInput;
    fantasyRosters?: Prisma.FantasyRosterUncheckedUpdateManyWithoutPlayerNestedInput;
    transactions?: Prisma.FantasyTransactionUncheckedUpdateManyWithoutPlayerNestedInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedUpdateManyWithoutPlayerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedUpdateManyWithoutPlayerNestedInput;
    playerIdMaps?: Prisma.PlayerIdMapUncheckedUpdateManyWithoutPlayerNestedInput;
};
export type MlbPlayerCreateManyInput = {
    playerId?: number;
    retrosheetId?: string | null;
    mlbId?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    bats?: string | null;
    throws?: string | null;
    birthDate?: Date | string | null;
    debutDate?: Date | string | null;
};
export type MlbPlayerUpdateManyMutationInput = {
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lastName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bats?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    throws?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    birthDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    debutDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type MlbPlayerUncheckedUpdateManyInput = {
    playerId?: Prisma.IntFieldUpdateOperationsInput | number;
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lastName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bats?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    throws?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    birthDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    debutDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type MlbPlayerCountOrderByAggregateInput = {
    playerId?: Prisma.SortOrder;
    retrosheetId?: Prisma.SortOrder;
    mlbId?: Prisma.SortOrder;
    firstName?: Prisma.SortOrder;
    lastName?: Prisma.SortOrder;
    bats?: Prisma.SortOrder;
    throws?: Prisma.SortOrder;
    birthDate?: Prisma.SortOrder;
    debutDate?: Prisma.SortOrder;
};
export type MlbPlayerAvgOrderByAggregateInput = {
    playerId?: Prisma.SortOrder;
};
export type MlbPlayerMaxOrderByAggregateInput = {
    playerId?: Prisma.SortOrder;
    retrosheetId?: Prisma.SortOrder;
    mlbId?: Prisma.SortOrder;
    firstName?: Prisma.SortOrder;
    lastName?: Prisma.SortOrder;
    bats?: Prisma.SortOrder;
    throws?: Prisma.SortOrder;
    birthDate?: Prisma.SortOrder;
    debutDate?: Prisma.SortOrder;
};
export type MlbPlayerMinOrderByAggregateInput = {
    playerId?: Prisma.SortOrder;
    retrosheetId?: Prisma.SortOrder;
    mlbId?: Prisma.SortOrder;
    firstName?: Prisma.SortOrder;
    lastName?: Prisma.SortOrder;
    bats?: Prisma.SortOrder;
    throws?: Prisma.SortOrder;
    birthDate?: Prisma.SortOrder;
    debutDate?: Prisma.SortOrder;
};
export type MlbPlayerSumOrderByAggregateInput = {
    playerId?: Prisma.SortOrder;
};
export type MlbPlayerNullableScalarRelationFilter = {
    is?: Prisma.MlbPlayerWhereInput | null;
    isNot?: Prisma.MlbPlayerWhereInput | null;
};
export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
};
export type MlbPlayerCreateNestedOneWithoutBattingStatsInput = {
    create?: Prisma.XOR<Prisma.MlbPlayerCreateWithoutBattingStatsInput, Prisma.MlbPlayerUncheckedCreateWithoutBattingStatsInput>;
    connectOrCreate?: Prisma.MlbPlayerCreateOrConnectWithoutBattingStatsInput;
    connect?: Prisma.MlbPlayerWhereUniqueInput;
};
export type MlbPlayerUpdateOneWithoutBattingStatsNestedInput = {
    create?: Prisma.XOR<Prisma.MlbPlayerCreateWithoutBattingStatsInput, Prisma.MlbPlayerUncheckedCreateWithoutBattingStatsInput>;
    connectOrCreate?: Prisma.MlbPlayerCreateOrConnectWithoutBattingStatsInput;
    upsert?: Prisma.MlbPlayerUpsertWithoutBattingStatsInput;
    disconnect?: Prisma.MlbPlayerWhereInput | boolean;
    delete?: Prisma.MlbPlayerWhereInput | boolean;
    connect?: Prisma.MlbPlayerWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MlbPlayerUpdateToOneWithWhereWithoutBattingStatsInput, Prisma.MlbPlayerUpdateWithoutBattingStatsInput>, Prisma.MlbPlayerUncheckedUpdateWithoutBattingStatsInput>;
};
export type MlbPlayerCreateNestedOneWithoutPitchingStatsInput = {
    create?: Prisma.XOR<Prisma.MlbPlayerCreateWithoutPitchingStatsInput, Prisma.MlbPlayerUncheckedCreateWithoutPitchingStatsInput>;
    connectOrCreate?: Prisma.MlbPlayerCreateOrConnectWithoutPitchingStatsInput;
    connect?: Prisma.MlbPlayerWhereUniqueInput;
};
export type MlbPlayerUpdateOneWithoutPitchingStatsNestedInput = {
    create?: Prisma.XOR<Prisma.MlbPlayerCreateWithoutPitchingStatsInput, Prisma.MlbPlayerUncheckedCreateWithoutPitchingStatsInput>;
    connectOrCreate?: Prisma.MlbPlayerCreateOrConnectWithoutPitchingStatsInput;
    upsert?: Prisma.MlbPlayerUpsertWithoutPitchingStatsInput;
    disconnect?: Prisma.MlbPlayerWhereInput | boolean;
    delete?: Prisma.MlbPlayerWhereInput | boolean;
    connect?: Prisma.MlbPlayerWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MlbPlayerUpdateToOneWithWhereWithoutPitchingStatsInput, Prisma.MlbPlayerUpdateWithoutPitchingStatsInput>, Prisma.MlbPlayerUncheckedUpdateWithoutPitchingStatsInput>;
};
export type MlbPlayerCreateNestedOneWithoutRosProjectionsInput = {
    create?: Prisma.XOR<Prisma.MlbPlayerCreateWithoutRosProjectionsInput, Prisma.MlbPlayerUncheckedCreateWithoutRosProjectionsInput>;
    connectOrCreate?: Prisma.MlbPlayerCreateOrConnectWithoutRosProjectionsInput;
    connect?: Prisma.MlbPlayerWhereUniqueInput;
};
export type MlbPlayerUpdateOneWithoutRosProjectionsNestedInput = {
    create?: Prisma.XOR<Prisma.MlbPlayerCreateWithoutRosProjectionsInput, Prisma.MlbPlayerUncheckedCreateWithoutRosProjectionsInput>;
    connectOrCreate?: Prisma.MlbPlayerCreateOrConnectWithoutRosProjectionsInput;
    upsert?: Prisma.MlbPlayerUpsertWithoutRosProjectionsInput;
    disconnect?: Prisma.MlbPlayerWhereInput | boolean;
    delete?: Prisma.MlbPlayerWhereInput | boolean;
    connect?: Prisma.MlbPlayerWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MlbPlayerUpdateToOneWithWhereWithoutRosProjectionsInput, Prisma.MlbPlayerUpdateWithoutRosProjectionsInput>, Prisma.MlbPlayerUncheckedUpdateWithoutRosProjectionsInput>;
};
export type MlbPlayerCreateNestedOneWithoutWeeklyProjectionsInput = {
    create?: Prisma.XOR<Prisma.MlbPlayerCreateWithoutWeeklyProjectionsInput, Prisma.MlbPlayerUncheckedCreateWithoutWeeklyProjectionsInput>;
    connectOrCreate?: Prisma.MlbPlayerCreateOrConnectWithoutWeeklyProjectionsInput;
    connect?: Prisma.MlbPlayerWhereUniqueInput;
};
export type MlbPlayerUpdateOneWithoutWeeklyProjectionsNestedInput = {
    create?: Prisma.XOR<Prisma.MlbPlayerCreateWithoutWeeklyProjectionsInput, Prisma.MlbPlayerUncheckedCreateWithoutWeeklyProjectionsInput>;
    connectOrCreate?: Prisma.MlbPlayerCreateOrConnectWithoutWeeklyProjectionsInput;
    upsert?: Prisma.MlbPlayerUpsertWithoutWeeklyProjectionsInput;
    disconnect?: Prisma.MlbPlayerWhereInput | boolean;
    delete?: Prisma.MlbPlayerWhereInput | boolean;
    connect?: Prisma.MlbPlayerWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MlbPlayerUpdateToOneWithWhereWithoutWeeklyProjectionsInput, Prisma.MlbPlayerUpdateWithoutWeeklyProjectionsInput>, Prisma.MlbPlayerUncheckedUpdateWithoutWeeklyProjectionsInput>;
};
export type MlbPlayerCreateNestedOneWithoutFantasyRostersInput = {
    create?: Prisma.XOR<Prisma.MlbPlayerCreateWithoutFantasyRostersInput, Prisma.MlbPlayerUncheckedCreateWithoutFantasyRostersInput>;
    connectOrCreate?: Prisma.MlbPlayerCreateOrConnectWithoutFantasyRostersInput;
    connect?: Prisma.MlbPlayerWhereUniqueInput;
};
export type MlbPlayerUpdateOneWithoutFantasyRostersNestedInput = {
    create?: Prisma.XOR<Prisma.MlbPlayerCreateWithoutFantasyRostersInput, Prisma.MlbPlayerUncheckedCreateWithoutFantasyRostersInput>;
    connectOrCreate?: Prisma.MlbPlayerCreateOrConnectWithoutFantasyRostersInput;
    upsert?: Prisma.MlbPlayerUpsertWithoutFantasyRostersInput;
    disconnect?: Prisma.MlbPlayerWhereInput | boolean;
    delete?: Prisma.MlbPlayerWhereInput | boolean;
    connect?: Prisma.MlbPlayerWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MlbPlayerUpdateToOneWithWhereWithoutFantasyRostersInput, Prisma.MlbPlayerUpdateWithoutFantasyRostersInput>, Prisma.MlbPlayerUncheckedUpdateWithoutFantasyRostersInput>;
};
export type MlbPlayerCreateNestedOneWithoutTransactionsInput = {
    create?: Prisma.XOR<Prisma.MlbPlayerCreateWithoutTransactionsInput, Prisma.MlbPlayerUncheckedCreateWithoutTransactionsInput>;
    connectOrCreate?: Prisma.MlbPlayerCreateOrConnectWithoutTransactionsInput;
    connect?: Prisma.MlbPlayerWhereUniqueInput;
};
export type MlbPlayerUpdateOneWithoutTransactionsNestedInput = {
    create?: Prisma.XOR<Prisma.MlbPlayerCreateWithoutTransactionsInput, Prisma.MlbPlayerUncheckedCreateWithoutTransactionsInput>;
    connectOrCreate?: Prisma.MlbPlayerCreateOrConnectWithoutTransactionsInput;
    upsert?: Prisma.MlbPlayerUpsertWithoutTransactionsInput;
    disconnect?: Prisma.MlbPlayerWhereInput | boolean;
    delete?: Prisma.MlbPlayerWhereInput | boolean;
    connect?: Prisma.MlbPlayerWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MlbPlayerUpdateToOneWithWhereWithoutTransactionsInput, Prisma.MlbPlayerUpdateWithoutTransactionsInput>, Prisma.MlbPlayerUncheckedUpdateWithoutTransactionsInput>;
};
export type MlbPlayerCreateNestedOneWithoutDraftResultsInput = {
    create?: Prisma.XOR<Prisma.MlbPlayerCreateWithoutDraftResultsInput, Prisma.MlbPlayerUncheckedCreateWithoutDraftResultsInput>;
    connectOrCreate?: Prisma.MlbPlayerCreateOrConnectWithoutDraftResultsInput;
    connect?: Prisma.MlbPlayerWhereUniqueInput;
};
export type MlbPlayerUpdateOneWithoutDraftResultsNestedInput = {
    create?: Prisma.XOR<Prisma.MlbPlayerCreateWithoutDraftResultsInput, Prisma.MlbPlayerUncheckedCreateWithoutDraftResultsInput>;
    connectOrCreate?: Prisma.MlbPlayerCreateOrConnectWithoutDraftResultsInput;
    upsert?: Prisma.MlbPlayerUpsertWithoutDraftResultsInput;
    disconnect?: Prisma.MlbPlayerWhereInput | boolean;
    delete?: Prisma.MlbPlayerWhereInput | boolean;
    connect?: Prisma.MlbPlayerWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MlbPlayerUpdateToOneWithWhereWithoutDraftResultsInput, Prisma.MlbPlayerUpdateWithoutDraftResultsInput>, Prisma.MlbPlayerUncheckedUpdateWithoutDraftResultsInput>;
};
export type MlbPlayerCreateNestedOneWithoutKeeperAssignmentsInput = {
    create?: Prisma.XOR<Prisma.MlbPlayerCreateWithoutKeeperAssignmentsInput, Prisma.MlbPlayerUncheckedCreateWithoutKeeperAssignmentsInput>;
    connectOrCreate?: Prisma.MlbPlayerCreateOrConnectWithoutKeeperAssignmentsInput;
    connect?: Prisma.MlbPlayerWhereUniqueInput;
};
export type MlbPlayerUpdateOneWithoutKeeperAssignmentsNestedInput = {
    create?: Prisma.XOR<Prisma.MlbPlayerCreateWithoutKeeperAssignmentsInput, Prisma.MlbPlayerUncheckedCreateWithoutKeeperAssignmentsInput>;
    connectOrCreate?: Prisma.MlbPlayerCreateOrConnectWithoutKeeperAssignmentsInput;
    upsert?: Prisma.MlbPlayerUpsertWithoutKeeperAssignmentsInput;
    disconnect?: Prisma.MlbPlayerWhereInput | boolean;
    delete?: Prisma.MlbPlayerWhereInput | boolean;
    connect?: Prisma.MlbPlayerWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MlbPlayerUpdateToOneWithWhereWithoutKeeperAssignmentsInput, Prisma.MlbPlayerUpdateWithoutKeeperAssignmentsInput>, Prisma.MlbPlayerUncheckedUpdateWithoutKeeperAssignmentsInput>;
};
export type MlbPlayerCreateNestedOneWithoutPlayerIdMapsInput = {
    create?: Prisma.XOR<Prisma.MlbPlayerCreateWithoutPlayerIdMapsInput, Prisma.MlbPlayerUncheckedCreateWithoutPlayerIdMapsInput>;
    connectOrCreate?: Prisma.MlbPlayerCreateOrConnectWithoutPlayerIdMapsInput;
    connect?: Prisma.MlbPlayerWhereUniqueInput;
};
export type MlbPlayerUpdateOneWithoutPlayerIdMapsNestedInput = {
    create?: Prisma.XOR<Prisma.MlbPlayerCreateWithoutPlayerIdMapsInput, Prisma.MlbPlayerUncheckedCreateWithoutPlayerIdMapsInput>;
    connectOrCreate?: Prisma.MlbPlayerCreateOrConnectWithoutPlayerIdMapsInput;
    upsert?: Prisma.MlbPlayerUpsertWithoutPlayerIdMapsInput;
    disconnect?: Prisma.MlbPlayerWhereInput | boolean;
    delete?: Prisma.MlbPlayerWhereInput | boolean;
    connect?: Prisma.MlbPlayerWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MlbPlayerUpdateToOneWithWhereWithoutPlayerIdMapsInput, Prisma.MlbPlayerUpdateWithoutPlayerIdMapsInput>, Prisma.MlbPlayerUncheckedUpdateWithoutPlayerIdMapsInput>;
};
export type MlbPlayerCreateWithoutBattingStatsInput = {
    retrosheetId?: string | null;
    mlbId?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    bats?: string | null;
    throws?: string | null;
    birthDate?: Date | string | null;
    debutDate?: Date | string | null;
    pitchingStats?: Prisma.MlbPitchingGameStatCreateNestedManyWithoutPlayerInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionCreateNestedManyWithoutPlayerInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionCreateNestedManyWithoutPlayerInput;
    fantasyRosters?: Prisma.FantasyRosterCreateNestedManyWithoutPlayerInput;
    transactions?: Prisma.FantasyTransactionCreateNestedManyWithoutPlayerInput;
    draftResults?: Prisma.FantasyDraftResultCreateNestedManyWithoutPlayerInput;
    keeperAssignments?: Prisma.KeeperAssignmentCreateNestedManyWithoutPlayerInput;
    playerIdMaps?: Prisma.PlayerIdMapCreateNestedManyWithoutPlayerInput;
};
export type MlbPlayerUncheckedCreateWithoutBattingStatsInput = {
    playerId?: number;
    retrosheetId?: string | null;
    mlbId?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    bats?: string | null;
    throws?: string | null;
    birthDate?: Date | string | null;
    debutDate?: Date | string | null;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedCreateNestedManyWithoutPlayerInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionUncheckedCreateNestedManyWithoutPlayerInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionUncheckedCreateNestedManyWithoutPlayerInput;
    fantasyRosters?: Prisma.FantasyRosterUncheckedCreateNestedManyWithoutPlayerInput;
    transactions?: Prisma.FantasyTransactionUncheckedCreateNestedManyWithoutPlayerInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedCreateNestedManyWithoutPlayerInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedCreateNestedManyWithoutPlayerInput;
    playerIdMaps?: Prisma.PlayerIdMapUncheckedCreateNestedManyWithoutPlayerInput;
};
export type MlbPlayerCreateOrConnectWithoutBattingStatsInput = {
    where: Prisma.MlbPlayerWhereUniqueInput;
    create: Prisma.XOR<Prisma.MlbPlayerCreateWithoutBattingStatsInput, Prisma.MlbPlayerUncheckedCreateWithoutBattingStatsInput>;
};
export type MlbPlayerUpsertWithoutBattingStatsInput = {
    update: Prisma.XOR<Prisma.MlbPlayerUpdateWithoutBattingStatsInput, Prisma.MlbPlayerUncheckedUpdateWithoutBattingStatsInput>;
    create: Prisma.XOR<Prisma.MlbPlayerCreateWithoutBattingStatsInput, Prisma.MlbPlayerUncheckedCreateWithoutBattingStatsInput>;
    where?: Prisma.MlbPlayerWhereInput;
};
export type MlbPlayerUpdateToOneWithWhereWithoutBattingStatsInput = {
    where?: Prisma.MlbPlayerWhereInput;
    data: Prisma.XOR<Prisma.MlbPlayerUpdateWithoutBattingStatsInput, Prisma.MlbPlayerUncheckedUpdateWithoutBattingStatsInput>;
};
export type MlbPlayerUpdateWithoutBattingStatsInput = {
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lastName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bats?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    throws?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    birthDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    debutDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pitchingStats?: Prisma.MlbPitchingGameStatUpdateManyWithoutPlayerNestedInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionUpdateManyWithoutPlayerNestedInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionUpdateManyWithoutPlayerNestedInput;
    fantasyRosters?: Prisma.FantasyRosterUpdateManyWithoutPlayerNestedInput;
    transactions?: Prisma.FantasyTransactionUpdateManyWithoutPlayerNestedInput;
    draftResults?: Prisma.FantasyDraftResultUpdateManyWithoutPlayerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUpdateManyWithoutPlayerNestedInput;
    playerIdMaps?: Prisma.PlayerIdMapUpdateManyWithoutPlayerNestedInput;
};
export type MlbPlayerUncheckedUpdateWithoutBattingStatsInput = {
    playerId?: Prisma.IntFieldUpdateOperationsInput | number;
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lastName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bats?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    throws?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    birthDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    debutDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedUpdateManyWithoutPlayerNestedInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionUncheckedUpdateManyWithoutPlayerNestedInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionUncheckedUpdateManyWithoutPlayerNestedInput;
    fantasyRosters?: Prisma.FantasyRosterUncheckedUpdateManyWithoutPlayerNestedInput;
    transactions?: Prisma.FantasyTransactionUncheckedUpdateManyWithoutPlayerNestedInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedUpdateManyWithoutPlayerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedUpdateManyWithoutPlayerNestedInput;
    playerIdMaps?: Prisma.PlayerIdMapUncheckedUpdateManyWithoutPlayerNestedInput;
};
export type MlbPlayerCreateWithoutPitchingStatsInput = {
    retrosheetId?: string | null;
    mlbId?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    bats?: string | null;
    throws?: string | null;
    birthDate?: Date | string | null;
    debutDate?: Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatCreateNestedManyWithoutPlayerInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionCreateNestedManyWithoutPlayerInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionCreateNestedManyWithoutPlayerInput;
    fantasyRosters?: Prisma.FantasyRosterCreateNestedManyWithoutPlayerInput;
    transactions?: Prisma.FantasyTransactionCreateNestedManyWithoutPlayerInput;
    draftResults?: Prisma.FantasyDraftResultCreateNestedManyWithoutPlayerInput;
    keeperAssignments?: Prisma.KeeperAssignmentCreateNestedManyWithoutPlayerInput;
    playerIdMaps?: Prisma.PlayerIdMapCreateNestedManyWithoutPlayerInput;
};
export type MlbPlayerUncheckedCreateWithoutPitchingStatsInput = {
    playerId?: number;
    retrosheetId?: string | null;
    mlbId?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    bats?: string | null;
    throws?: string | null;
    birthDate?: Date | string | null;
    debutDate?: Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatUncheckedCreateNestedManyWithoutPlayerInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionUncheckedCreateNestedManyWithoutPlayerInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionUncheckedCreateNestedManyWithoutPlayerInput;
    fantasyRosters?: Prisma.FantasyRosterUncheckedCreateNestedManyWithoutPlayerInput;
    transactions?: Prisma.FantasyTransactionUncheckedCreateNestedManyWithoutPlayerInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedCreateNestedManyWithoutPlayerInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedCreateNestedManyWithoutPlayerInput;
    playerIdMaps?: Prisma.PlayerIdMapUncheckedCreateNestedManyWithoutPlayerInput;
};
export type MlbPlayerCreateOrConnectWithoutPitchingStatsInput = {
    where: Prisma.MlbPlayerWhereUniqueInput;
    create: Prisma.XOR<Prisma.MlbPlayerCreateWithoutPitchingStatsInput, Prisma.MlbPlayerUncheckedCreateWithoutPitchingStatsInput>;
};
export type MlbPlayerUpsertWithoutPitchingStatsInput = {
    update: Prisma.XOR<Prisma.MlbPlayerUpdateWithoutPitchingStatsInput, Prisma.MlbPlayerUncheckedUpdateWithoutPitchingStatsInput>;
    create: Prisma.XOR<Prisma.MlbPlayerCreateWithoutPitchingStatsInput, Prisma.MlbPlayerUncheckedCreateWithoutPitchingStatsInput>;
    where?: Prisma.MlbPlayerWhereInput;
};
export type MlbPlayerUpdateToOneWithWhereWithoutPitchingStatsInput = {
    where?: Prisma.MlbPlayerWhereInput;
    data: Prisma.XOR<Prisma.MlbPlayerUpdateWithoutPitchingStatsInput, Prisma.MlbPlayerUncheckedUpdateWithoutPitchingStatsInput>;
};
export type MlbPlayerUpdateWithoutPitchingStatsInput = {
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lastName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bats?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    throws?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    birthDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    debutDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatUpdateManyWithoutPlayerNestedInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionUpdateManyWithoutPlayerNestedInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionUpdateManyWithoutPlayerNestedInput;
    fantasyRosters?: Prisma.FantasyRosterUpdateManyWithoutPlayerNestedInput;
    transactions?: Prisma.FantasyTransactionUpdateManyWithoutPlayerNestedInput;
    draftResults?: Prisma.FantasyDraftResultUpdateManyWithoutPlayerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUpdateManyWithoutPlayerNestedInput;
    playerIdMaps?: Prisma.PlayerIdMapUpdateManyWithoutPlayerNestedInput;
};
export type MlbPlayerUncheckedUpdateWithoutPitchingStatsInput = {
    playerId?: Prisma.IntFieldUpdateOperationsInput | number;
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lastName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bats?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    throws?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    birthDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    debutDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatUncheckedUpdateManyWithoutPlayerNestedInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionUncheckedUpdateManyWithoutPlayerNestedInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionUncheckedUpdateManyWithoutPlayerNestedInput;
    fantasyRosters?: Prisma.FantasyRosterUncheckedUpdateManyWithoutPlayerNestedInput;
    transactions?: Prisma.FantasyTransactionUncheckedUpdateManyWithoutPlayerNestedInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedUpdateManyWithoutPlayerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedUpdateManyWithoutPlayerNestedInput;
    playerIdMaps?: Prisma.PlayerIdMapUncheckedUpdateManyWithoutPlayerNestedInput;
};
export type MlbPlayerCreateWithoutRosProjectionsInput = {
    retrosheetId?: string | null;
    mlbId?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    bats?: string | null;
    throws?: string | null;
    birthDate?: Date | string | null;
    debutDate?: Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatCreateNestedManyWithoutPlayerInput;
    pitchingStats?: Prisma.MlbPitchingGameStatCreateNestedManyWithoutPlayerInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionCreateNestedManyWithoutPlayerInput;
    fantasyRosters?: Prisma.FantasyRosterCreateNestedManyWithoutPlayerInput;
    transactions?: Prisma.FantasyTransactionCreateNestedManyWithoutPlayerInput;
    draftResults?: Prisma.FantasyDraftResultCreateNestedManyWithoutPlayerInput;
    keeperAssignments?: Prisma.KeeperAssignmentCreateNestedManyWithoutPlayerInput;
    playerIdMaps?: Prisma.PlayerIdMapCreateNestedManyWithoutPlayerInput;
};
export type MlbPlayerUncheckedCreateWithoutRosProjectionsInput = {
    playerId?: number;
    retrosheetId?: string | null;
    mlbId?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    bats?: string | null;
    throws?: string | null;
    birthDate?: Date | string | null;
    debutDate?: Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatUncheckedCreateNestedManyWithoutPlayerInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedCreateNestedManyWithoutPlayerInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionUncheckedCreateNestedManyWithoutPlayerInput;
    fantasyRosters?: Prisma.FantasyRosterUncheckedCreateNestedManyWithoutPlayerInput;
    transactions?: Prisma.FantasyTransactionUncheckedCreateNestedManyWithoutPlayerInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedCreateNestedManyWithoutPlayerInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedCreateNestedManyWithoutPlayerInput;
    playerIdMaps?: Prisma.PlayerIdMapUncheckedCreateNestedManyWithoutPlayerInput;
};
export type MlbPlayerCreateOrConnectWithoutRosProjectionsInput = {
    where: Prisma.MlbPlayerWhereUniqueInput;
    create: Prisma.XOR<Prisma.MlbPlayerCreateWithoutRosProjectionsInput, Prisma.MlbPlayerUncheckedCreateWithoutRosProjectionsInput>;
};
export type MlbPlayerUpsertWithoutRosProjectionsInput = {
    update: Prisma.XOR<Prisma.MlbPlayerUpdateWithoutRosProjectionsInput, Prisma.MlbPlayerUncheckedUpdateWithoutRosProjectionsInput>;
    create: Prisma.XOR<Prisma.MlbPlayerCreateWithoutRosProjectionsInput, Prisma.MlbPlayerUncheckedCreateWithoutRosProjectionsInput>;
    where?: Prisma.MlbPlayerWhereInput;
};
export type MlbPlayerUpdateToOneWithWhereWithoutRosProjectionsInput = {
    where?: Prisma.MlbPlayerWhereInput;
    data: Prisma.XOR<Prisma.MlbPlayerUpdateWithoutRosProjectionsInput, Prisma.MlbPlayerUncheckedUpdateWithoutRosProjectionsInput>;
};
export type MlbPlayerUpdateWithoutRosProjectionsInput = {
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lastName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bats?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    throws?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    birthDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    debutDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatUpdateManyWithoutPlayerNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUpdateManyWithoutPlayerNestedInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionUpdateManyWithoutPlayerNestedInput;
    fantasyRosters?: Prisma.FantasyRosterUpdateManyWithoutPlayerNestedInput;
    transactions?: Prisma.FantasyTransactionUpdateManyWithoutPlayerNestedInput;
    draftResults?: Prisma.FantasyDraftResultUpdateManyWithoutPlayerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUpdateManyWithoutPlayerNestedInput;
    playerIdMaps?: Prisma.PlayerIdMapUpdateManyWithoutPlayerNestedInput;
};
export type MlbPlayerUncheckedUpdateWithoutRosProjectionsInput = {
    playerId?: Prisma.IntFieldUpdateOperationsInput | number;
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lastName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bats?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    throws?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    birthDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    debutDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatUncheckedUpdateManyWithoutPlayerNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedUpdateManyWithoutPlayerNestedInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionUncheckedUpdateManyWithoutPlayerNestedInput;
    fantasyRosters?: Prisma.FantasyRosterUncheckedUpdateManyWithoutPlayerNestedInput;
    transactions?: Prisma.FantasyTransactionUncheckedUpdateManyWithoutPlayerNestedInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedUpdateManyWithoutPlayerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedUpdateManyWithoutPlayerNestedInput;
    playerIdMaps?: Prisma.PlayerIdMapUncheckedUpdateManyWithoutPlayerNestedInput;
};
export type MlbPlayerCreateWithoutWeeklyProjectionsInput = {
    retrosheetId?: string | null;
    mlbId?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    bats?: string | null;
    throws?: string | null;
    birthDate?: Date | string | null;
    debutDate?: Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatCreateNestedManyWithoutPlayerInput;
    pitchingStats?: Prisma.MlbPitchingGameStatCreateNestedManyWithoutPlayerInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionCreateNestedManyWithoutPlayerInput;
    fantasyRosters?: Prisma.FantasyRosterCreateNestedManyWithoutPlayerInput;
    transactions?: Prisma.FantasyTransactionCreateNestedManyWithoutPlayerInput;
    draftResults?: Prisma.FantasyDraftResultCreateNestedManyWithoutPlayerInput;
    keeperAssignments?: Prisma.KeeperAssignmentCreateNestedManyWithoutPlayerInput;
    playerIdMaps?: Prisma.PlayerIdMapCreateNestedManyWithoutPlayerInput;
};
export type MlbPlayerUncheckedCreateWithoutWeeklyProjectionsInput = {
    playerId?: number;
    retrosheetId?: string | null;
    mlbId?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    bats?: string | null;
    throws?: string | null;
    birthDate?: Date | string | null;
    debutDate?: Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatUncheckedCreateNestedManyWithoutPlayerInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedCreateNestedManyWithoutPlayerInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionUncheckedCreateNestedManyWithoutPlayerInput;
    fantasyRosters?: Prisma.FantasyRosterUncheckedCreateNestedManyWithoutPlayerInput;
    transactions?: Prisma.FantasyTransactionUncheckedCreateNestedManyWithoutPlayerInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedCreateNestedManyWithoutPlayerInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedCreateNestedManyWithoutPlayerInput;
    playerIdMaps?: Prisma.PlayerIdMapUncheckedCreateNestedManyWithoutPlayerInput;
};
export type MlbPlayerCreateOrConnectWithoutWeeklyProjectionsInput = {
    where: Prisma.MlbPlayerWhereUniqueInput;
    create: Prisma.XOR<Prisma.MlbPlayerCreateWithoutWeeklyProjectionsInput, Prisma.MlbPlayerUncheckedCreateWithoutWeeklyProjectionsInput>;
};
export type MlbPlayerUpsertWithoutWeeklyProjectionsInput = {
    update: Prisma.XOR<Prisma.MlbPlayerUpdateWithoutWeeklyProjectionsInput, Prisma.MlbPlayerUncheckedUpdateWithoutWeeklyProjectionsInput>;
    create: Prisma.XOR<Prisma.MlbPlayerCreateWithoutWeeklyProjectionsInput, Prisma.MlbPlayerUncheckedCreateWithoutWeeklyProjectionsInput>;
    where?: Prisma.MlbPlayerWhereInput;
};
export type MlbPlayerUpdateToOneWithWhereWithoutWeeklyProjectionsInput = {
    where?: Prisma.MlbPlayerWhereInput;
    data: Prisma.XOR<Prisma.MlbPlayerUpdateWithoutWeeklyProjectionsInput, Prisma.MlbPlayerUncheckedUpdateWithoutWeeklyProjectionsInput>;
};
export type MlbPlayerUpdateWithoutWeeklyProjectionsInput = {
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lastName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bats?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    throws?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    birthDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    debutDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatUpdateManyWithoutPlayerNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUpdateManyWithoutPlayerNestedInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionUpdateManyWithoutPlayerNestedInput;
    fantasyRosters?: Prisma.FantasyRosterUpdateManyWithoutPlayerNestedInput;
    transactions?: Prisma.FantasyTransactionUpdateManyWithoutPlayerNestedInput;
    draftResults?: Prisma.FantasyDraftResultUpdateManyWithoutPlayerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUpdateManyWithoutPlayerNestedInput;
    playerIdMaps?: Prisma.PlayerIdMapUpdateManyWithoutPlayerNestedInput;
};
export type MlbPlayerUncheckedUpdateWithoutWeeklyProjectionsInput = {
    playerId?: Prisma.IntFieldUpdateOperationsInput | number;
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lastName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bats?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    throws?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    birthDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    debutDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatUncheckedUpdateManyWithoutPlayerNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedUpdateManyWithoutPlayerNestedInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionUncheckedUpdateManyWithoutPlayerNestedInput;
    fantasyRosters?: Prisma.FantasyRosterUncheckedUpdateManyWithoutPlayerNestedInput;
    transactions?: Prisma.FantasyTransactionUncheckedUpdateManyWithoutPlayerNestedInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedUpdateManyWithoutPlayerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedUpdateManyWithoutPlayerNestedInput;
    playerIdMaps?: Prisma.PlayerIdMapUncheckedUpdateManyWithoutPlayerNestedInput;
};
export type MlbPlayerCreateWithoutFantasyRostersInput = {
    retrosheetId?: string | null;
    mlbId?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    bats?: string | null;
    throws?: string | null;
    birthDate?: Date | string | null;
    debutDate?: Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatCreateNestedManyWithoutPlayerInput;
    pitchingStats?: Prisma.MlbPitchingGameStatCreateNestedManyWithoutPlayerInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionCreateNestedManyWithoutPlayerInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionCreateNestedManyWithoutPlayerInput;
    transactions?: Prisma.FantasyTransactionCreateNestedManyWithoutPlayerInput;
    draftResults?: Prisma.FantasyDraftResultCreateNestedManyWithoutPlayerInput;
    keeperAssignments?: Prisma.KeeperAssignmentCreateNestedManyWithoutPlayerInput;
    playerIdMaps?: Prisma.PlayerIdMapCreateNestedManyWithoutPlayerInput;
};
export type MlbPlayerUncheckedCreateWithoutFantasyRostersInput = {
    playerId?: number;
    retrosheetId?: string | null;
    mlbId?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    bats?: string | null;
    throws?: string | null;
    birthDate?: Date | string | null;
    debutDate?: Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatUncheckedCreateNestedManyWithoutPlayerInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedCreateNestedManyWithoutPlayerInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionUncheckedCreateNestedManyWithoutPlayerInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionUncheckedCreateNestedManyWithoutPlayerInput;
    transactions?: Prisma.FantasyTransactionUncheckedCreateNestedManyWithoutPlayerInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedCreateNestedManyWithoutPlayerInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedCreateNestedManyWithoutPlayerInput;
    playerIdMaps?: Prisma.PlayerIdMapUncheckedCreateNestedManyWithoutPlayerInput;
};
export type MlbPlayerCreateOrConnectWithoutFantasyRostersInput = {
    where: Prisma.MlbPlayerWhereUniqueInput;
    create: Prisma.XOR<Prisma.MlbPlayerCreateWithoutFantasyRostersInput, Prisma.MlbPlayerUncheckedCreateWithoutFantasyRostersInput>;
};
export type MlbPlayerUpsertWithoutFantasyRostersInput = {
    update: Prisma.XOR<Prisma.MlbPlayerUpdateWithoutFantasyRostersInput, Prisma.MlbPlayerUncheckedUpdateWithoutFantasyRostersInput>;
    create: Prisma.XOR<Prisma.MlbPlayerCreateWithoutFantasyRostersInput, Prisma.MlbPlayerUncheckedCreateWithoutFantasyRostersInput>;
    where?: Prisma.MlbPlayerWhereInput;
};
export type MlbPlayerUpdateToOneWithWhereWithoutFantasyRostersInput = {
    where?: Prisma.MlbPlayerWhereInput;
    data: Prisma.XOR<Prisma.MlbPlayerUpdateWithoutFantasyRostersInput, Prisma.MlbPlayerUncheckedUpdateWithoutFantasyRostersInput>;
};
export type MlbPlayerUpdateWithoutFantasyRostersInput = {
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lastName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bats?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    throws?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    birthDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    debutDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatUpdateManyWithoutPlayerNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUpdateManyWithoutPlayerNestedInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionUpdateManyWithoutPlayerNestedInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionUpdateManyWithoutPlayerNestedInput;
    transactions?: Prisma.FantasyTransactionUpdateManyWithoutPlayerNestedInput;
    draftResults?: Prisma.FantasyDraftResultUpdateManyWithoutPlayerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUpdateManyWithoutPlayerNestedInput;
    playerIdMaps?: Prisma.PlayerIdMapUpdateManyWithoutPlayerNestedInput;
};
export type MlbPlayerUncheckedUpdateWithoutFantasyRostersInput = {
    playerId?: Prisma.IntFieldUpdateOperationsInput | number;
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lastName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bats?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    throws?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    birthDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    debutDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatUncheckedUpdateManyWithoutPlayerNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedUpdateManyWithoutPlayerNestedInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionUncheckedUpdateManyWithoutPlayerNestedInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionUncheckedUpdateManyWithoutPlayerNestedInput;
    transactions?: Prisma.FantasyTransactionUncheckedUpdateManyWithoutPlayerNestedInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedUpdateManyWithoutPlayerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedUpdateManyWithoutPlayerNestedInput;
    playerIdMaps?: Prisma.PlayerIdMapUncheckedUpdateManyWithoutPlayerNestedInput;
};
export type MlbPlayerCreateWithoutTransactionsInput = {
    retrosheetId?: string | null;
    mlbId?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    bats?: string | null;
    throws?: string | null;
    birthDate?: Date | string | null;
    debutDate?: Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatCreateNestedManyWithoutPlayerInput;
    pitchingStats?: Prisma.MlbPitchingGameStatCreateNestedManyWithoutPlayerInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionCreateNestedManyWithoutPlayerInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionCreateNestedManyWithoutPlayerInput;
    fantasyRosters?: Prisma.FantasyRosterCreateNestedManyWithoutPlayerInput;
    draftResults?: Prisma.FantasyDraftResultCreateNestedManyWithoutPlayerInput;
    keeperAssignments?: Prisma.KeeperAssignmentCreateNestedManyWithoutPlayerInput;
    playerIdMaps?: Prisma.PlayerIdMapCreateNestedManyWithoutPlayerInput;
};
export type MlbPlayerUncheckedCreateWithoutTransactionsInput = {
    playerId?: number;
    retrosheetId?: string | null;
    mlbId?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    bats?: string | null;
    throws?: string | null;
    birthDate?: Date | string | null;
    debutDate?: Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatUncheckedCreateNestedManyWithoutPlayerInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedCreateNestedManyWithoutPlayerInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionUncheckedCreateNestedManyWithoutPlayerInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionUncheckedCreateNestedManyWithoutPlayerInput;
    fantasyRosters?: Prisma.FantasyRosterUncheckedCreateNestedManyWithoutPlayerInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedCreateNestedManyWithoutPlayerInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedCreateNestedManyWithoutPlayerInput;
    playerIdMaps?: Prisma.PlayerIdMapUncheckedCreateNestedManyWithoutPlayerInput;
};
export type MlbPlayerCreateOrConnectWithoutTransactionsInput = {
    where: Prisma.MlbPlayerWhereUniqueInput;
    create: Prisma.XOR<Prisma.MlbPlayerCreateWithoutTransactionsInput, Prisma.MlbPlayerUncheckedCreateWithoutTransactionsInput>;
};
export type MlbPlayerUpsertWithoutTransactionsInput = {
    update: Prisma.XOR<Prisma.MlbPlayerUpdateWithoutTransactionsInput, Prisma.MlbPlayerUncheckedUpdateWithoutTransactionsInput>;
    create: Prisma.XOR<Prisma.MlbPlayerCreateWithoutTransactionsInput, Prisma.MlbPlayerUncheckedCreateWithoutTransactionsInput>;
    where?: Prisma.MlbPlayerWhereInput;
};
export type MlbPlayerUpdateToOneWithWhereWithoutTransactionsInput = {
    where?: Prisma.MlbPlayerWhereInput;
    data: Prisma.XOR<Prisma.MlbPlayerUpdateWithoutTransactionsInput, Prisma.MlbPlayerUncheckedUpdateWithoutTransactionsInput>;
};
export type MlbPlayerUpdateWithoutTransactionsInput = {
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lastName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bats?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    throws?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    birthDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    debutDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatUpdateManyWithoutPlayerNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUpdateManyWithoutPlayerNestedInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionUpdateManyWithoutPlayerNestedInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionUpdateManyWithoutPlayerNestedInput;
    fantasyRosters?: Prisma.FantasyRosterUpdateManyWithoutPlayerNestedInput;
    draftResults?: Prisma.FantasyDraftResultUpdateManyWithoutPlayerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUpdateManyWithoutPlayerNestedInput;
    playerIdMaps?: Prisma.PlayerIdMapUpdateManyWithoutPlayerNestedInput;
};
export type MlbPlayerUncheckedUpdateWithoutTransactionsInput = {
    playerId?: Prisma.IntFieldUpdateOperationsInput | number;
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lastName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bats?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    throws?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    birthDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    debutDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatUncheckedUpdateManyWithoutPlayerNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedUpdateManyWithoutPlayerNestedInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionUncheckedUpdateManyWithoutPlayerNestedInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionUncheckedUpdateManyWithoutPlayerNestedInput;
    fantasyRosters?: Prisma.FantasyRosterUncheckedUpdateManyWithoutPlayerNestedInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedUpdateManyWithoutPlayerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedUpdateManyWithoutPlayerNestedInput;
    playerIdMaps?: Prisma.PlayerIdMapUncheckedUpdateManyWithoutPlayerNestedInput;
};
export type MlbPlayerCreateWithoutDraftResultsInput = {
    retrosheetId?: string | null;
    mlbId?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    bats?: string | null;
    throws?: string | null;
    birthDate?: Date | string | null;
    debutDate?: Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatCreateNestedManyWithoutPlayerInput;
    pitchingStats?: Prisma.MlbPitchingGameStatCreateNestedManyWithoutPlayerInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionCreateNestedManyWithoutPlayerInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionCreateNestedManyWithoutPlayerInput;
    fantasyRosters?: Prisma.FantasyRosterCreateNestedManyWithoutPlayerInput;
    transactions?: Prisma.FantasyTransactionCreateNestedManyWithoutPlayerInput;
    keeperAssignments?: Prisma.KeeperAssignmentCreateNestedManyWithoutPlayerInput;
    playerIdMaps?: Prisma.PlayerIdMapCreateNestedManyWithoutPlayerInput;
};
export type MlbPlayerUncheckedCreateWithoutDraftResultsInput = {
    playerId?: number;
    retrosheetId?: string | null;
    mlbId?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    bats?: string | null;
    throws?: string | null;
    birthDate?: Date | string | null;
    debutDate?: Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatUncheckedCreateNestedManyWithoutPlayerInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedCreateNestedManyWithoutPlayerInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionUncheckedCreateNestedManyWithoutPlayerInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionUncheckedCreateNestedManyWithoutPlayerInput;
    fantasyRosters?: Prisma.FantasyRosterUncheckedCreateNestedManyWithoutPlayerInput;
    transactions?: Prisma.FantasyTransactionUncheckedCreateNestedManyWithoutPlayerInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedCreateNestedManyWithoutPlayerInput;
    playerIdMaps?: Prisma.PlayerIdMapUncheckedCreateNestedManyWithoutPlayerInput;
};
export type MlbPlayerCreateOrConnectWithoutDraftResultsInput = {
    where: Prisma.MlbPlayerWhereUniqueInput;
    create: Prisma.XOR<Prisma.MlbPlayerCreateWithoutDraftResultsInput, Prisma.MlbPlayerUncheckedCreateWithoutDraftResultsInput>;
};
export type MlbPlayerUpsertWithoutDraftResultsInput = {
    update: Prisma.XOR<Prisma.MlbPlayerUpdateWithoutDraftResultsInput, Prisma.MlbPlayerUncheckedUpdateWithoutDraftResultsInput>;
    create: Prisma.XOR<Prisma.MlbPlayerCreateWithoutDraftResultsInput, Prisma.MlbPlayerUncheckedCreateWithoutDraftResultsInput>;
    where?: Prisma.MlbPlayerWhereInput;
};
export type MlbPlayerUpdateToOneWithWhereWithoutDraftResultsInput = {
    where?: Prisma.MlbPlayerWhereInput;
    data: Prisma.XOR<Prisma.MlbPlayerUpdateWithoutDraftResultsInput, Prisma.MlbPlayerUncheckedUpdateWithoutDraftResultsInput>;
};
export type MlbPlayerUpdateWithoutDraftResultsInput = {
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lastName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bats?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    throws?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    birthDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    debutDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatUpdateManyWithoutPlayerNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUpdateManyWithoutPlayerNestedInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionUpdateManyWithoutPlayerNestedInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionUpdateManyWithoutPlayerNestedInput;
    fantasyRosters?: Prisma.FantasyRosterUpdateManyWithoutPlayerNestedInput;
    transactions?: Prisma.FantasyTransactionUpdateManyWithoutPlayerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUpdateManyWithoutPlayerNestedInput;
    playerIdMaps?: Prisma.PlayerIdMapUpdateManyWithoutPlayerNestedInput;
};
export type MlbPlayerUncheckedUpdateWithoutDraftResultsInput = {
    playerId?: Prisma.IntFieldUpdateOperationsInput | number;
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lastName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bats?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    throws?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    birthDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    debutDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatUncheckedUpdateManyWithoutPlayerNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedUpdateManyWithoutPlayerNestedInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionUncheckedUpdateManyWithoutPlayerNestedInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionUncheckedUpdateManyWithoutPlayerNestedInput;
    fantasyRosters?: Prisma.FantasyRosterUncheckedUpdateManyWithoutPlayerNestedInput;
    transactions?: Prisma.FantasyTransactionUncheckedUpdateManyWithoutPlayerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedUpdateManyWithoutPlayerNestedInput;
    playerIdMaps?: Prisma.PlayerIdMapUncheckedUpdateManyWithoutPlayerNestedInput;
};
export type MlbPlayerCreateWithoutKeeperAssignmentsInput = {
    retrosheetId?: string | null;
    mlbId?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    bats?: string | null;
    throws?: string | null;
    birthDate?: Date | string | null;
    debutDate?: Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatCreateNestedManyWithoutPlayerInput;
    pitchingStats?: Prisma.MlbPitchingGameStatCreateNestedManyWithoutPlayerInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionCreateNestedManyWithoutPlayerInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionCreateNestedManyWithoutPlayerInput;
    fantasyRosters?: Prisma.FantasyRosterCreateNestedManyWithoutPlayerInput;
    transactions?: Prisma.FantasyTransactionCreateNestedManyWithoutPlayerInput;
    draftResults?: Prisma.FantasyDraftResultCreateNestedManyWithoutPlayerInput;
    playerIdMaps?: Prisma.PlayerIdMapCreateNestedManyWithoutPlayerInput;
};
export type MlbPlayerUncheckedCreateWithoutKeeperAssignmentsInput = {
    playerId?: number;
    retrosheetId?: string | null;
    mlbId?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    bats?: string | null;
    throws?: string | null;
    birthDate?: Date | string | null;
    debutDate?: Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatUncheckedCreateNestedManyWithoutPlayerInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedCreateNestedManyWithoutPlayerInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionUncheckedCreateNestedManyWithoutPlayerInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionUncheckedCreateNestedManyWithoutPlayerInput;
    fantasyRosters?: Prisma.FantasyRosterUncheckedCreateNestedManyWithoutPlayerInput;
    transactions?: Prisma.FantasyTransactionUncheckedCreateNestedManyWithoutPlayerInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedCreateNestedManyWithoutPlayerInput;
    playerIdMaps?: Prisma.PlayerIdMapUncheckedCreateNestedManyWithoutPlayerInput;
};
export type MlbPlayerCreateOrConnectWithoutKeeperAssignmentsInput = {
    where: Prisma.MlbPlayerWhereUniqueInput;
    create: Prisma.XOR<Prisma.MlbPlayerCreateWithoutKeeperAssignmentsInput, Prisma.MlbPlayerUncheckedCreateWithoutKeeperAssignmentsInput>;
};
export type MlbPlayerUpsertWithoutKeeperAssignmentsInput = {
    update: Prisma.XOR<Prisma.MlbPlayerUpdateWithoutKeeperAssignmentsInput, Prisma.MlbPlayerUncheckedUpdateWithoutKeeperAssignmentsInput>;
    create: Prisma.XOR<Prisma.MlbPlayerCreateWithoutKeeperAssignmentsInput, Prisma.MlbPlayerUncheckedCreateWithoutKeeperAssignmentsInput>;
    where?: Prisma.MlbPlayerWhereInput;
};
export type MlbPlayerUpdateToOneWithWhereWithoutKeeperAssignmentsInput = {
    where?: Prisma.MlbPlayerWhereInput;
    data: Prisma.XOR<Prisma.MlbPlayerUpdateWithoutKeeperAssignmentsInput, Prisma.MlbPlayerUncheckedUpdateWithoutKeeperAssignmentsInput>;
};
export type MlbPlayerUpdateWithoutKeeperAssignmentsInput = {
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lastName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bats?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    throws?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    birthDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    debutDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatUpdateManyWithoutPlayerNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUpdateManyWithoutPlayerNestedInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionUpdateManyWithoutPlayerNestedInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionUpdateManyWithoutPlayerNestedInput;
    fantasyRosters?: Prisma.FantasyRosterUpdateManyWithoutPlayerNestedInput;
    transactions?: Prisma.FantasyTransactionUpdateManyWithoutPlayerNestedInput;
    draftResults?: Prisma.FantasyDraftResultUpdateManyWithoutPlayerNestedInput;
    playerIdMaps?: Prisma.PlayerIdMapUpdateManyWithoutPlayerNestedInput;
};
export type MlbPlayerUncheckedUpdateWithoutKeeperAssignmentsInput = {
    playerId?: Prisma.IntFieldUpdateOperationsInput | number;
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lastName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bats?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    throws?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    birthDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    debutDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatUncheckedUpdateManyWithoutPlayerNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedUpdateManyWithoutPlayerNestedInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionUncheckedUpdateManyWithoutPlayerNestedInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionUncheckedUpdateManyWithoutPlayerNestedInput;
    fantasyRosters?: Prisma.FantasyRosterUncheckedUpdateManyWithoutPlayerNestedInput;
    transactions?: Prisma.FantasyTransactionUncheckedUpdateManyWithoutPlayerNestedInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedUpdateManyWithoutPlayerNestedInput;
    playerIdMaps?: Prisma.PlayerIdMapUncheckedUpdateManyWithoutPlayerNestedInput;
};
export type MlbPlayerCreateWithoutPlayerIdMapsInput = {
    retrosheetId?: string | null;
    mlbId?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    bats?: string | null;
    throws?: string | null;
    birthDate?: Date | string | null;
    debutDate?: Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatCreateNestedManyWithoutPlayerInput;
    pitchingStats?: Prisma.MlbPitchingGameStatCreateNestedManyWithoutPlayerInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionCreateNestedManyWithoutPlayerInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionCreateNestedManyWithoutPlayerInput;
    fantasyRosters?: Prisma.FantasyRosterCreateNestedManyWithoutPlayerInput;
    transactions?: Prisma.FantasyTransactionCreateNestedManyWithoutPlayerInput;
    draftResults?: Prisma.FantasyDraftResultCreateNestedManyWithoutPlayerInput;
    keeperAssignments?: Prisma.KeeperAssignmentCreateNestedManyWithoutPlayerInput;
};
export type MlbPlayerUncheckedCreateWithoutPlayerIdMapsInput = {
    playerId?: number;
    retrosheetId?: string | null;
    mlbId?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    bats?: string | null;
    throws?: string | null;
    birthDate?: Date | string | null;
    debutDate?: Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatUncheckedCreateNestedManyWithoutPlayerInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedCreateNestedManyWithoutPlayerInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionUncheckedCreateNestedManyWithoutPlayerInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionUncheckedCreateNestedManyWithoutPlayerInput;
    fantasyRosters?: Prisma.FantasyRosterUncheckedCreateNestedManyWithoutPlayerInput;
    transactions?: Prisma.FantasyTransactionUncheckedCreateNestedManyWithoutPlayerInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedCreateNestedManyWithoutPlayerInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedCreateNestedManyWithoutPlayerInput;
};
export type MlbPlayerCreateOrConnectWithoutPlayerIdMapsInput = {
    where: Prisma.MlbPlayerWhereUniqueInput;
    create: Prisma.XOR<Prisma.MlbPlayerCreateWithoutPlayerIdMapsInput, Prisma.MlbPlayerUncheckedCreateWithoutPlayerIdMapsInput>;
};
export type MlbPlayerUpsertWithoutPlayerIdMapsInput = {
    update: Prisma.XOR<Prisma.MlbPlayerUpdateWithoutPlayerIdMapsInput, Prisma.MlbPlayerUncheckedUpdateWithoutPlayerIdMapsInput>;
    create: Prisma.XOR<Prisma.MlbPlayerCreateWithoutPlayerIdMapsInput, Prisma.MlbPlayerUncheckedCreateWithoutPlayerIdMapsInput>;
    where?: Prisma.MlbPlayerWhereInput;
};
export type MlbPlayerUpdateToOneWithWhereWithoutPlayerIdMapsInput = {
    where?: Prisma.MlbPlayerWhereInput;
    data: Prisma.XOR<Prisma.MlbPlayerUpdateWithoutPlayerIdMapsInput, Prisma.MlbPlayerUncheckedUpdateWithoutPlayerIdMapsInput>;
};
export type MlbPlayerUpdateWithoutPlayerIdMapsInput = {
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lastName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bats?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    throws?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    birthDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    debutDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatUpdateManyWithoutPlayerNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUpdateManyWithoutPlayerNestedInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionUpdateManyWithoutPlayerNestedInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionUpdateManyWithoutPlayerNestedInput;
    fantasyRosters?: Prisma.FantasyRosterUpdateManyWithoutPlayerNestedInput;
    transactions?: Prisma.FantasyTransactionUpdateManyWithoutPlayerNestedInput;
    draftResults?: Prisma.FantasyDraftResultUpdateManyWithoutPlayerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUpdateManyWithoutPlayerNestedInput;
};
export type MlbPlayerUncheckedUpdateWithoutPlayerIdMapsInput = {
    playerId?: Prisma.IntFieldUpdateOperationsInput | number;
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firstName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lastName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bats?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    throws?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    birthDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    debutDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    battingStats?: Prisma.MlbBattingGameStatUncheckedUpdateManyWithoutPlayerNestedInput;
    pitchingStats?: Prisma.MlbPitchingGameStatUncheckedUpdateManyWithoutPlayerNestedInput;
    rosProjections?: Prisma.PlayerRestOfSeasonProjectionUncheckedUpdateManyWithoutPlayerNestedInput;
    weeklyProjections?: Prisma.PlayerWeeklyProjectionUncheckedUpdateManyWithoutPlayerNestedInput;
    fantasyRosters?: Prisma.FantasyRosterUncheckedUpdateManyWithoutPlayerNestedInput;
    transactions?: Prisma.FantasyTransactionUncheckedUpdateManyWithoutPlayerNestedInput;
    draftResults?: Prisma.FantasyDraftResultUncheckedUpdateManyWithoutPlayerNestedInput;
    keeperAssignments?: Prisma.KeeperAssignmentUncheckedUpdateManyWithoutPlayerNestedInput;
};
export type MlbPlayerCountOutputType = {
    battingStats: number;
    pitchingStats: number;
    rosProjections: number;
    weeklyProjections: number;
    fantasyRosters: number;
    transactions: number;
    draftResults: number;
    keeperAssignments: number;
    playerIdMaps: number;
};
export type MlbPlayerCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    battingStats?: boolean | MlbPlayerCountOutputTypeCountBattingStatsArgs;
    pitchingStats?: boolean | MlbPlayerCountOutputTypeCountPitchingStatsArgs;
    rosProjections?: boolean | MlbPlayerCountOutputTypeCountRosProjectionsArgs;
    weeklyProjections?: boolean | MlbPlayerCountOutputTypeCountWeeklyProjectionsArgs;
    fantasyRosters?: boolean | MlbPlayerCountOutputTypeCountFantasyRostersArgs;
    transactions?: boolean | MlbPlayerCountOutputTypeCountTransactionsArgs;
    draftResults?: boolean | MlbPlayerCountOutputTypeCountDraftResultsArgs;
    keeperAssignments?: boolean | MlbPlayerCountOutputTypeCountKeeperAssignmentsArgs;
    playerIdMaps?: boolean | MlbPlayerCountOutputTypeCountPlayerIdMapsArgs;
};
export type MlbPlayerCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbPlayerCountOutputTypeSelect<ExtArgs> | null;
};
export type MlbPlayerCountOutputTypeCountBattingStatsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MlbBattingGameStatWhereInput;
};
export type MlbPlayerCountOutputTypeCountPitchingStatsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MlbPitchingGameStatWhereInput;
};
export type MlbPlayerCountOutputTypeCountRosProjectionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PlayerRestOfSeasonProjectionWhereInput;
};
export type MlbPlayerCountOutputTypeCountWeeklyProjectionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PlayerWeeklyProjectionWhereInput;
};
export type MlbPlayerCountOutputTypeCountFantasyRostersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyRosterWhereInput;
};
export type MlbPlayerCountOutputTypeCountTransactionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyTransactionWhereInput;
};
export type MlbPlayerCountOutputTypeCountDraftResultsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyDraftResultWhereInput;
};
export type MlbPlayerCountOutputTypeCountKeeperAssignmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.KeeperAssignmentWhereInput;
};
export type MlbPlayerCountOutputTypeCountPlayerIdMapsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PlayerIdMapWhereInput;
};
export type MlbPlayerSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    playerId?: boolean;
    retrosheetId?: boolean;
    mlbId?: boolean;
    firstName?: boolean;
    lastName?: boolean;
    bats?: boolean;
    throws?: boolean;
    birthDate?: boolean;
    debutDate?: boolean;
    battingStats?: boolean | Prisma.MlbPlayer$battingStatsArgs<ExtArgs>;
    pitchingStats?: boolean | Prisma.MlbPlayer$pitchingStatsArgs<ExtArgs>;
    rosProjections?: boolean | Prisma.MlbPlayer$rosProjectionsArgs<ExtArgs>;
    weeklyProjections?: boolean | Prisma.MlbPlayer$weeklyProjectionsArgs<ExtArgs>;
    fantasyRosters?: boolean | Prisma.MlbPlayer$fantasyRostersArgs<ExtArgs>;
    transactions?: boolean | Prisma.MlbPlayer$transactionsArgs<ExtArgs>;
    draftResults?: boolean | Prisma.MlbPlayer$draftResultsArgs<ExtArgs>;
    keeperAssignments?: boolean | Prisma.MlbPlayer$keeperAssignmentsArgs<ExtArgs>;
    playerIdMaps?: boolean | Prisma.MlbPlayer$playerIdMapsArgs<ExtArgs>;
    _count?: boolean | Prisma.MlbPlayerCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["mlbPlayer"]>;
export type MlbPlayerSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    playerId?: boolean;
    retrosheetId?: boolean;
    mlbId?: boolean;
    firstName?: boolean;
    lastName?: boolean;
    bats?: boolean;
    throws?: boolean;
    birthDate?: boolean;
    debutDate?: boolean;
}, ExtArgs["result"]["mlbPlayer"]>;
export type MlbPlayerSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    playerId?: boolean;
    retrosheetId?: boolean;
    mlbId?: boolean;
    firstName?: boolean;
    lastName?: boolean;
    bats?: boolean;
    throws?: boolean;
    birthDate?: boolean;
    debutDate?: boolean;
}, ExtArgs["result"]["mlbPlayer"]>;
export type MlbPlayerSelectScalar = {
    playerId?: boolean;
    retrosheetId?: boolean;
    mlbId?: boolean;
    firstName?: boolean;
    lastName?: boolean;
    bats?: boolean;
    throws?: boolean;
    birthDate?: boolean;
    debutDate?: boolean;
};
export type MlbPlayerOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"playerId" | "retrosheetId" | "mlbId" | "firstName" | "lastName" | "bats" | "throws" | "birthDate" | "debutDate", ExtArgs["result"]["mlbPlayer"]>;
export type MlbPlayerInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    battingStats?: boolean | Prisma.MlbPlayer$battingStatsArgs<ExtArgs>;
    pitchingStats?: boolean | Prisma.MlbPlayer$pitchingStatsArgs<ExtArgs>;
    rosProjections?: boolean | Prisma.MlbPlayer$rosProjectionsArgs<ExtArgs>;
    weeklyProjections?: boolean | Prisma.MlbPlayer$weeklyProjectionsArgs<ExtArgs>;
    fantasyRosters?: boolean | Prisma.MlbPlayer$fantasyRostersArgs<ExtArgs>;
    transactions?: boolean | Prisma.MlbPlayer$transactionsArgs<ExtArgs>;
    draftResults?: boolean | Prisma.MlbPlayer$draftResultsArgs<ExtArgs>;
    keeperAssignments?: boolean | Prisma.MlbPlayer$keeperAssignmentsArgs<ExtArgs>;
    playerIdMaps?: boolean | Prisma.MlbPlayer$playerIdMapsArgs<ExtArgs>;
    _count?: boolean | Prisma.MlbPlayerCountOutputTypeDefaultArgs<ExtArgs>;
};
export type MlbPlayerIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type MlbPlayerIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $MlbPlayerPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MlbPlayer";
    objects: {
        battingStats: Prisma.$MlbBattingGameStatPayload<ExtArgs>[];
        pitchingStats: Prisma.$MlbPitchingGameStatPayload<ExtArgs>[];
        rosProjections: Prisma.$PlayerRestOfSeasonProjectionPayload<ExtArgs>[];
        weeklyProjections: Prisma.$PlayerWeeklyProjectionPayload<ExtArgs>[];
        fantasyRosters: Prisma.$FantasyRosterPayload<ExtArgs>[];
        transactions: Prisma.$FantasyTransactionPayload<ExtArgs>[];
        draftResults: Prisma.$FantasyDraftResultPayload<ExtArgs>[];
        keeperAssignments: Prisma.$KeeperAssignmentPayload<ExtArgs>[];
        playerIdMaps: Prisma.$PlayerIdMapPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        playerId: number;
        retrosheetId: string | null;
        mlbId: string | null;
        firstName: string | null;
        lastName: string | null;
        bats: string | null;
        throws: string | null;
        birthDate: Date | null;
        debutDate: Date | null;
    }, ExtArgs["result"]["mlbPlayer"]>;
    composites: {};
};
export type MlbPlayerGetPayload<S extends boolean | null | undefined | MlbPlayerDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MlbPlayerPayload, S>;
export type MlbPlayerCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MlbPlayerFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MlbPlayerCountAggregateInputType | true;
};
export interface MlbPlayerDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MlbPlayer'];
        meta: {
            name: 'MlbPlayer';
        };
    };
    findUnique<T extends MlbPlayerFindUniqueArgs>(args: Prisma.SelectSubset<T, MlbPlayerFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MlbPlayerClient<runtime.Types.Result.GetResult<Prisma.$MlbPlayerPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends MlbPlayerFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MlbPlayerFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MlbPlayerClient<runtime.Types.Result.GetResult<Prisma.$MlbPlayerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends MlbPlayerFindFirstArgs>(args?: Prisma.SelectSubset<T, MlbPlayerFindFirstArgs<ExtArgs>>): Prisma.Prisma__MlbPlayerClient<runtime.Types.Result.GetResult<Prisma.$MlbPlayerPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends MlbPlayerFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MlbPlayerFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MlbPlayerClient<runtime.Types.Result.GetResult<Prisma.$MlbPlayerPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends MlbPlayerFindManyArgs>(args?: Prisma.SelectSubset<T, MlbPlayerFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MlbPlayerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends MlbPlayerCreateArgs>(args: Prisma.SelectSubset<T, MlbPlayerCreateArgs<ExtArgs>>): Prisma.Prisma__MlbPlayerClient<runtime.Types.Result.GetResult<Prisma.$MlbPlayerPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends MlbPlayerCreateManyArgs>(args?: Prisma.SelectSubset<T, MlbPlayerCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends MlbPlayerCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, MlbPlayerCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MlbPlayerPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends MlbPlayerDeleteArgs>(args: Prisma.SelectSubset<T, MlbPlayerDeleteArgs<ExtArgs>>): Prisma.Prisma__MlbPlayerClient<runtime.Types.Result.GetResult<Prisma.$MlbPlayerPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends MlbPlayerUpdateArgs>(args: Prisma.SelectSubset<T, MlbPlayerUpdateArgs<ExtArgs>>): Prisma.Prisma__MlbPlayerClient<runtime.Types.Result.GetResult<Prisma.$MlbPlayerPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends MlbPlayerDeleteManyArgs>(args?: Prisma.SelectSubset<T, MlbPlayerDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends MlbPlayerUpdateManyArgs>(args: Prisma.SelectSubset<T, MlbPlayerUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends MlbPlayerUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, MlbPlayerUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MlbPlayerPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends MlbPlayerUpsertArgs>(args: Prisma.SelectSubset<T, MlbPlayerUpsertArgs<ExtArgs>>): Prisma.Prisma__MlbPlayerClient<runtime.Types.Result.GetResult<Prisma.$MlbPlayerPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends MlbPlayerCountArgs>(args?: Prisma.Subset<T, MlbPlayerCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MlbPlayerCountAggregateOutputType> : number>;
    aggregate<T extends MlbPlayerAggregateArgs>(args: Prisma.Subset<T, MlbPlayerAggregateArgs>): Prisma.PrismaPromise<GetMlbPlayerAggregateType<T>>;
    groupBy<T extends MlbPlayerGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MlbPlayerGroupByArgs['orderBy'];
    } : {
        orderBy?: MlbPlayerGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MlbPlayerGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMlbPlayerGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: MlbPlayerFieldRefs;
}
export interface Prisma__MlbPlayerClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    battingStats<T extends Prisma.MlbPlayer$battingStatsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MlbPlayer$battingStatsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MlbBattingGameStatPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    pitchingStats<T extends Prisma.MlbPlayer$pitchingStatsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MlbPlayer$pitchingStatsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MlbPitchingGameStatPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    rosProjections<T extends Prisma.MlbPlayer$rosProjectionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MlbPlayer$rosProjectionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PlayerRestOfSeasonProjectionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    weeklyProjections<T extends Prisma.MlbPlayer$weeklyProjectionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MlbPlayer$weeklyProjectionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PlayerWeeklyProjectionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    fantasyRosters<T extends Prisma.MlbPlayer$fantasyRostersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MlbPlayer$fantasyRostersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyRosterPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    transactions<T extends Prisma.MlbPlayer$transactionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MlbPlayer$transactionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyTransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    draftResults<T extends Prisma.MlbPlayer$draftResultsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MlbPlayer$draftResultsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyDraftResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    keeperAssignments<T extends Prisma.MlbPlayer$keeperAssignmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MlbPlayer$keeperAssignmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$KeeperAssignmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    playerIdMaps<T extends Prisma.MlbPlayer$playerIdMapsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MlbPlayer$playerIdMapsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PlayerIdMapPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface MlbPlayerFieldRefs {
    readonly playerId: Prisma.FieldRef<"MlbPlayer", 'Int'>;
    readonly retrosheetId: Prisma.FieldRef<"MlbPlayer", 'String'>;
    readonly mlbId: Prisma.FieldRef<"MlbPlayer", 'String'>;
    readonly firstName: Prisma.FieldRef<"MlbPlayer", 'String'>;
    readonly lastName: Prisma.FieldRef<"MlbPlayer", 'String'>;
    readonly bats: Prisma.FieldRef<"MlbPlayer", 'String'>;
    readonly throws: Prisma.FieldRef<"MlbPlayer", 'String'>;
    readonly birthDate: Prisma.FieldRef<"MlbPlayer", 'DateTime'>;
    readonly debutDate: Prisma.FieldRef<"MlbPlayer", 'DateTime'>;
}
export type MlbPlayerFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbPlayerSelect<ExtArgs> | null;
    omit?: Prisma.MlbPlayerOmit<ExtArgs> | null;
    include?: Prisma.MlbPlayerInclude<ExtArgs> | null;
    where: Prisma.MlbPlayerWhereUniqueInput;
};
export type MlbPlayerFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbPlayerSelect<ExtArgs> | null;
    omit?: Prisma.MlbPlayerOmit<ExtArgs> | null;
    include?: Prisma.MlbPlayerInclude<ExtArgs> | null;
    where: Prisma.MlbPlayerWhereUniqueInput;
};
export type MlbPlayerFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbPlayerSelect<ExtArgs> | null;
    omit?: Prisma.MlbPlayerOmit<ExtArgs> | null;
    include?: Prisma.MlbPlayerInclude<ExtArgs> | null;
    where?: Prisma.MlbPlayerWhereInput;
    orderBy?: Prisma.MlbPlayerOrderByWithRelationInput | Prisma.MlbPlayerOrderByWithRelationInput[];
    cursor?: Prisma.MlbPlayerWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MlbPlayerScalarFieldEnum | Prisma.MlbPlayerScalarFieldEnum[];
};
export type MlbPlayerFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbPlayerSelect<ExtArgs> | null;
    omit?: Prisma.MlbPlayerOmit<ExtArgs> | null;
    include?: Prisma.MlbPlayerInclude<ExtArgs> | null;
    where?: Prisma.MlbPlayerWhereInput;
    orderBy?: Prisma.MlbPlayerOrderByWithRelationInput | Prisma.MlbPlayerOrderByWithRelationInput[];
    cursor?: Prisma.MlbPlayerWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MlbPlayerScalarFieldEnum | Prisma.MlbPlayerScalarFieldEnum[];
};
export type MlbPlayerFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbPlayerSelect<ExtArgs> | null;
    omit?: Prisma.MlbPlayerOmit<ExtArgs> | null;
    include?: Prisma.MlbPlayerInclude<ExtArgs> | null;
    where?: Prisma.MlbPlayerWhereInput;
    orderBy?: Prisma.MlbPlayerOrderByWithRelationInput | Prisma.MlbPlayerOrderByWithRelationInput[];
    cursor?: Prisma.MlbPlayerWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MlbPlayerScalarFieldEnum | Prisma.MlbPlayerScalarFieldEnum[];
};
export type MlbPlayerCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbPlayerSelect<ExtArgs> | null;
    omit?: Prisma.MlbPlayerOmit<ExtArgs> | null;
    include?: Prisma.MlbPlayerInclude<ExtArgs> | null;
    data?: Prisma.XOR<Prisma.MlbPlayerCreateInput, Prisma.MlbPlayerUncheckedCreateInput>;
};
export type MlbPlayerCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.MlbPlayerCreateManyInput | Prisma.MlbPlayerCreateManyInput[];
    skipDuplicates?: boolean;
};
export type MlbPlayerCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbPlayerSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MlbPlayerOmit<ExtArgs> | null;
    data: Prisma.MlbPlayerCreateManyInput | Prisma.MlbPlayerCreateManyInput[];
    skipDuplicates?: boolean;
};
export type MlbPlayerUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbPlayerSelect<ExtArgs> | null;
    omit?: Prisma.MlbPlayerOmit<ExtArgs> | null;
    include?: Prisma.MlbPlayerInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MlbPlayerUpdateInput, Prisma.MlbPlayerUncheckedUpdateInput>;
    where: Prisma.MlbPlayerWhereUniqueInput;
};
export type MlbPlayerUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.MlbPlayerUpdateManyMutationInput, Prisma.MlbPlayerUncheckedUpdateManyInput>;
    where?: Prisma.MlbPlayerWhereInput;
    limit?: number;
};
export type MlbPlayerUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbPlayerSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MlbPlayerOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MlbPlayerUpdateManyMutationInput, Prisma.MlbPlayerUncheckedUpdateManyInput>;
    where?: Prisma.MlbPlayerWhereInput;
    limit?: number;
};
export type MlbPlayerUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbPlayerSelect<ExtArgs> | null;
    omit?: Prisma.MlbPlayerOmit<ExtArgs> | null;
    include?: Prisma.MlbPlayerInclude<ExtArgs> | null;
    where: Prisma.MlbPlayerWhereUniqueInput;
    create: Prisma.XOR<Prisma.MlbPlayerCreateInput, Prisma.MlbPlayerUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.MlbPlayerUpdateInput, Prisma.MlbPlayerUncheckedUpdateInput>;
};
export type MlbPlayerDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbPlayerSelect<ExtArgs> | null;
    omit?: Prisma.MlbPlayerOmit<ExtArgs> | null;
    include?: Prisma.MlbPlayerInclude<ExtArgs> | null;
    where: Prisma.MlbPlayerWhereUniqueInput;
};
export type MlbPlayerDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MlbPlayerWhereInput;
    limit?: number;
};
export type MlbPlayer$battingStatsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MlbPlayer$pitchingStatsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MlbPlayer$rosProjectionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PlayerRestOfSeasonProjectionSelect<ExtArgs> | null;
    omit?: Prisma.PlayerRestOfSeasonProjectionOmit<ExtArgs> | null;
    include?: Prisma.PlayerRestOfSeasonProjectionInclude<ExtArgs> | null;
    where?: Prisma.PlayerRestOfSeasonProjectionWhereInput;
    orderBy?: Prisma.PlayerRestOfSeasonProjectionOrderByWithRelationInput | Prisma.PlayerRestOfSeasonProjectionOrderByWithRelationInput[];
    cursor?: Prisma.PlayerRestOfSeasonProjectionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PlayerRestOfSeasonProjectionScalarFieldEnum | Prisma.PlayerRestOfSeasonProjectionScalarFieldEnum[];
};
export type MlbPlayer$weeklyProjectionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PlayerWeeklyProjectionSelect<ExtArgs> | null;
    omit?: Prisma.PlayerWeeklyProjectionOmit<ExtArgs> | null;
    include?: Prisma.PlayerWeeklyProjectionInclude<ExtArgs> | null;
    where?: Prisma.PlayerWeeklyProjectionWhereInput;
    orderBy?: Prisma.PlayerWeeklyProjectionOrderByWithRelationInput | Prisma.PlayerWeeklyProjectionOrderByWithRelationInput[];
    cursor?: Prisma.PlayerWeeklyProjectionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PlayerWeeklyProjectionScalarFieldEnum | Prisma.PlayerWeeklyProjectionScalarFieldEnum[];
};
export type MlbPlayer$fantasyRostersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MlbPlayer$transactionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MlbPlayer$draftResultsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MlbPlayer$keeperAssignmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MlbPlayer$playerIdMapsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PlayerIdMapSelect<ExtArgs> | null;
    omit?: Prisma.PlayerIdMapOmit<ExtArgs> | null;
    include?: Prisma.PlayerIdMapInclude<ExtArgs> | null;
    where?: Prisma.PlayerIdMapWhereInput;
    orderBy?: Prisma.PlayerIdMapOrderByWithRelationInput | Prisma.PlayerIdMapOrderByWithRelationInput[];
    cursor?: Prisma.PlayerIdMapWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PlayerIdMapScalarFieldEnum | Prisma.PlayerIdMapScalarFieldEnum[];
};
export type MlbPlayerDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbPlayerSelect<ExtArgs> | null;
    omit?: Prisma.MlbPlayerOmit<ExtArgs> | null;
    include?: Prisma.MlbPlayerInclude<ExtArgs> | null;
};
export {};
