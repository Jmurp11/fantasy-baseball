import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type FantasyRosterModel = runtime.Types.Result.DefaultSelection<Prisma.$FantasyRosterPayload>;
export type AggregateFantasyRoster = {
    _count: FantasyRosterCountAggregateOutputType | null;
    _avg: FantasyRosterAvgAggregateOutputType | null;
    _sum: FantasyRosterSumAggregateOutputType | null;
    _min: FantasyRosterMinAggregateOutputType | null;
    _max: FantasyRosterMaxAggregateOutputType | null;
};
export type FantasyRosterAvgAggregateOutputType = {
    playerId: number | null;
};
export type FantasyRosterSumAggregateOutputType = {
    playerId: number | null;
};
export type FantasyRosterMinAggregateOutputType = {
    id: string | null;
    leagueId: string | null;
    teamId: string | null;
    playerId: number | null;
    position: string | null;
    isActive: boolean | null;
    rosterDate: Date | null;
};
export type FantasyRosterMaxAggregateOutputType = {
    id: string | null;
    leagueId: string | null;
    teamId: string | null;
    playerId: number | null;
    position: string | null;
    isActive: boolean | null;
    rosterDate: Date | null;
};
export type FantasyRosterCountAggregateOutputType = {
    id: number;
    leagueId: number;
    teamId: number;
    playerId: number;
    position: number;
    isActive: number;
    rosterDate: number;
    _all: number;
};
export type FantasyRosterAvgAggregateInputType = {
    playerId?: true;
};
export type FantasyRosterSumAggregateInputType = {
    playerId?: true;
};
export type FantasyRosterMinAggregateInputType = {
    id?: true;
    leagueId?: true;
    teamId?: true;
    playerId?: true;
    position?: true;
    isActive?: true;
    rosterDate?: true;
};
export type FantasyRosterMaxAggregateInputType = {
    id?: true;
    leagueId?: true;
    teamId?: true;
    playerId?: true;
    position?: true;
    isActive?: true;
    rosterDate?: true;
};
export type FantasyRosterCountAggregateInputType = {
    id?: true;
    leagueId?: true;
    teamId?: true;
    playerId?: true;
    position?: true;
    isActive?: true;
    rosterDate?: true;
    _all?: true;
};
export type FantasyRosterAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyRosterWhereInput;
    orderBy?: Prisma.FantasyRosterOrderByWithRelationInput | Prisma.FantasyRosterOrderByWithRelationInput[];
    cursor?: Prisma.FantasyRosterWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | FantasyRosterCountAggregateInputType;
    _avg?: FantasyRosterAvgAggregateInputType;
    _sum?: FantasyRosterSumAggregateInputType;
    _min?: FantasyRosterMinAggregateInputType;
    _max?: FantasyRosterMaxAggregateInputType;
};
export type GetFantasyRosterAggregateType<T extends FantasyRosterAggregateArgs> = {
    [P in keyof T & keyof AggregateFantasyRoster]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateFantasyRoster[P]> : Prisma.GetScalarType<T[P], AggregateFantasyRoster[P]>;
};
export type FantasyRosterGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyRosterWhereInput;
    orderBy?: Prisma.FantasyRosterOrderByWithAggregationInput | Prisma.FantasyRosterOrderByWithAggregationInput[];
    by: Prisma.FantasyRosterScalarFieldEnum[] | Prisma.FantasyRosterScalarFieldEnum;
    having?: Prisma.FantasyRosterScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: FantasyRosterCountAggregateInputType | true;
    _avg?: FantasyRosterAvgAggregateInputType;
    _sum?: FantasyRosterSumAggregateInputType;
    _min?: FantasyRosterMinAggregateInputType;
    _max?: FantasyRosterMaxAggregateInputType;
};
export type FantasyRosterGroupByOutputType = {
    id: string;
    leagueId: string | null;
    teamId: string | null;
    playerId: number | null;
    position: string | null;
    isActive: boolean | null;
    rosterDate: Date | null;
    _count: FantasyRosterCountAggregateOutputType | null;
    _avg: FantasyRosterAvgAggregateOutputType | null;
    _sum: FantasyRosterSumAggregateOutputType | null;
    _min: FantasyRosterMinAggregateOutputType | null;
    _max: FantasyRosterMaxAggregateOutputType | null;
};
type GetFantasyRosterGroupByPayload<T extends FantasyRosterGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<FantasyRosterGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof FantasyRosterGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], FantasyRosterGroupByOutputType[P]> : Prisma.GetScalarType<T[P], FantasyRosterGroupByOutputType[P]>;
}>>;
export type FantasyRosterWhereInput = {
    AND?: Prisma.FantasyRosterWhereInput | Prisma.FantasyRosterWhereInput[];
    OR?: Prisma.FantasyRosterWhereInput[];
    NOT?: Prisma.FantasyRosterWhereInput | Prisma.FantasyRosterWhereInput[];
    id?: Prisma.UuidFilter<"FantasyRoster"> | string;
    leagueId?: Prisma.UuidNullableFilter<"FantasyRoster"> | string | null;
    teamId?: Prisma.UuidNullableFilter<"FantasyRoster"> | string | null;
    playerId?: Prisma.IntNullableFilter<"FantasyRoster"> | number | null;
    position?: Prisma.StringNullableFilter<"FantasyRoster"> | string | null;
    isActive?: Prisma.BoolNullableFilter<"FantasyRoster"> | boolean | null;
    rosterDate?: Prisma.DateTimeNullableFilter<"FantasyRoster"> | Date | string | null;
    league?: Prisma.XOR<Prisma.FantasyLeagueNullableScalarRelationFilter, Prisma.FantasyLeagueWhereInput> | null;
    team?: Prisma.XOR<Prisma.FantasyTeamNullableScalarRelationFilter, Prisma.FantasyTeamWhereInput> | null;
    player?: Prisma.XOR<Prisma.MlbPlayerNullableScalarRelationFilter, Prisma.MlbPlayerWhereInput> | null;
};
export type FantasyRosterOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrderInput | Prisma.SortOrder;
    teamId?: Prisma.SortOrderInput | Prisma.SortOrder;
    playerId?: Prisma.SortOrderInput | Prisma.SortOrder;
    position?: Prisma.SortOrderInput | Prisma.SortOrder;
    isActive?: Prisma.SortOrderInput | Prisma.SortOrder;
    rosterDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    league?: Prisma.FantasyLeagueOrderByWithRelationInput;
    team?: Prisma.FantasyTeamOrderByWithRelationInput;
    player?: Prisma.MlbPlayerOrderByWithRelationInput;
};
export type FantasyRosterWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.FantasyRosterWhereInput | Prisma.FantasyRosterWhereInput[];
    OR?: Prisma.FantasyRosterWhereInput[];
    NOT?: Prisma.FantasyRosterWhereInput | Prisma.FantasyRosterWhereInput[];
    leagueId?: Prisma.UuidNullableFilter<"FantasyRoster"> | string | null;
    teamId?: Prisma.UuidNullableFilter<"FantasyRoster"> | string | null;
    playerId?: Prisma.IntNullableFilter<"FantasyRoster"> | number | null;
    position?: Prisma.StringNullableFilter<"FantasyRoster"> | string | null;
    isActive?: Prisma.BoolNullableFilter<"FantasyRoster"> | boolean | null;
    rosterDate?: Prisma.DateTimeNullableFilter<"FantasyRoster"> | Date | string | null;
    league?: Prisma.XOR<Prisma.FantasyLeagueNullableScalarRelationFilter, Prisma.FantasyLeagueWhereInput> | null;
    team?: Prisma.XOR<Prisma.FantasyTeamNullableScalarRelationFilter, Prisma.FantasyTeamWhereInput> | null;
    player?: Prisma.XOR<Prisma.MlbPlayerNullableScalarRelationFilter, Prisma.MlbPlayerWhereInput> | null;
}, "id">;
export type FantasyRosterOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrderInput | Prisma.SortOrder;
    teamId?: Prisma.SortOrderInput | Prisma.SortOrder;
    playerId?: Prisma.SortOrderInput | Prisma.SortOrder;
    position?: Prisma.SortOrderInput | Prisma.SortOrder;
    isActive?: Prisma.SortOrderInput | Prisma.SortOrder;
    rosterDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.FantasyRosterCountOrderByAggregateInput;
    _avg?: Prisma.FantasyRosterAvgOrderByAggregateInput;
    _max?: Prisma.FantasyRosterMaxOrderByAggregateInput;
    _min?: Prisma.FantasyRosterMinOrderByAggregateInput;
    _sum?: Prisma.FantasyRosterSumOrderByAggregateInput;
};
export type FantasyRosterScalarWhereWithAggregatesInput = {
    AND?: Prisma.FantasyRosterScalarWhereWithAggregatesInput | Prisma.FantasyRosterScalarWhereWithAggregatesInput[];
    OR?: Prisma.FantasyRosterScalarWhereWithAggregatesInput[];
    NOT?: Prisma.FantasyRosterScalarWhereWithAggregatesInput | Prisma.FantasyRosterScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"FantasyRoster"> | string;
    leagueId?: Prisma.UuidNullableWithAggregatesFilter<"FantasyRoster"> | string | null;
    teamId?: Prisma.UuidNullableWithAggregatesFilter<"FantasyRoster"> | string | null;
    playerId?: Prisma.IntNullableWithAggregatesFilter<"FantasyRoster"> | number | null;
    position?: Prisma.StringNullableWithAggregatesFilter<"FantasyRoster"> | string | null;
    isActive?: Prisma.BoolNullableWithAggregatesFilter<"FantasyRoster"> | boolean | null;
    rosterDate?: Prisma.DateTimeNullableWithAggregatesFilter<"FantasyRoster"> | Date | string | null;
};
export type FantasyRosterCreateInput = {
    id?: string;
    position?: string | null;
    isActive?: boolean | null;
    rosterDate?: Date | string | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutRostersInput;
    team?: Prisma.FantasyTeamCreateNestedOneWithoutRostersInput;
    player?: Prisma.MlbPlayerCreateNestedOneWithoutFantasyRostersInput;
};
export type FantasyRosterUncheckedCreateInput = {
    id?: string;
    leagueId?: string | null;
    teamId?: string | null;
    playerId?: number | null;
    position?: string | null;
    isActive?: boolean | null;
    rosterDate?: Date | string | null;
};
export type FantasyRosterUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    position?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    rosterDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutRostersNestedInput;
    team?: Prisma.FantasyTeamUpdateOneWithoutRostersNestedInput;
    player?: Prisma.MlbPlayerUpdateOneWithoutFantasyRostersNestedInput;
};
export type FantasyRosterUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    playerId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    position?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    rosterDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type FantasyRosterCreateManyInput = {
    id?: string;
    leagueId?: string | null;
    teamId?: string | null;
    playerId?: number | null;
    position?: string | null;
    isActive?: boolean | null;
    rosterDate?: Date | string | null;
};
export type FantasyRosterUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    position?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    rosterDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type FantasyRosterUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    playerId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    position?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    rosterDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type FantasyRosterListRelationFilter = {
    every?: Prisma.FantasyRosterWhereInput;
    some?: Prisma.FantasyRosterWhereInput;
    none?: Prisma.FantasyRosterWhereInput;
};
export type FantasyRosterOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type FantasyRosterCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrder;
    teamId?: Prisma.SortOrder;
    playerId?: Prisma.SortOrder;
    position?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    rosterDate?: Prisma.SortOrder;
};
export type FantasyRosterAvgOrderByAggregateInput = {
    playerId?: Prisma.SortOrder;
};
export type FantasyRosterMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrder;
    teamId?: Prisma.SortOrder;
    playerId?: Prisma.SortOrder;
    position?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    rosterDate?: Prisma.SortOrder;
};
export type FantasyRosterMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrder;
    teamId?: Prisma.SortOrder;
    playerId?: Prisma.SortOrder;
    position?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    rosterDate?: Prisma.SortOrder;
};
export type FantasyRosterSumOrderByAggregateInput = {
    playerId?: Prisma.SortOrder;
};
export type FantasyRosterCreateNestedManyWithoutPlayerInput = {
    create?: Prisma.XOR<Prisma.FantasyRosterCreateWithoutPlayerInput, Prisma.FantasyRosterUncheckedCreateWithoutPlayerInput> | Prisma.FantasyRosterCreateWithoutPlayerInput[] | Prisma.FantasyRosterUncheckedCreateWithoutPlayerInput[];
    connectOrCreate?: Prisma.FantasyRosterCreateOrConnectWithoutPlayerInput | Prisma.FantasyRosterCreateOrConnectWithoutPlayerInput[];
    createMany?: Prisma.FantasyRosterCreateManyPlayerInputEnvelope;
    connect?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
};
export type FantasyRosterUncheckedCreateNestedManyWithoutPlayerInput = {
    create?: Prisma.XOR<Prisma.FantasyRosterCreateWithoutPlayerInput, Prisma.FantasyRosterUncheckedCreateWithoutPlayerInput> | Prisma.FantasyRosterCreateWithoutPlayerInput[] | Prisma.FantasyRosterUncheckedCreateWithoutPlayerInput[];
    connectOrCreate?: Prisma.FantasyRosterCreateOrConnectWithoutPlayerInput | Prisma.FantasyRosterCreateOrConnectWithoutPlayerInput[];
    createMany?: Prisma.FantasyRosterCreateManyPlayerInputEnvelope;
    connect?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
};
export type FantasyRosterUpdateManyWithoutPlayerNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyRosterCreateWithoutPlayerInput, Prisma.FantasyRosterUncheckedCreateWithoutPlayerInput> | Prisma.FantasyRosterCreateWithoutPlayerInput[] | Prisma.FantasyRosterUncheckedCreateWithoutPlayerInput[];
    connectOrCreate?: Prisma.FantasyRosterCreateOrConnectWithoutPlayerInput | Prisma.FantasyRosterCreateOrConnectWithoutPlayerInput[];
    upsert?: Prisma.FantasyRosterUpsertWithWhereUniqueWithoutPlayerInput | Prisma.FantasyRosterUpsertWithWhereUniqueWithoutPlayerInput[];
    createMany?: Prisma.FantasyRosterCreateManyPlayerInputEnvelope;
    set?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
    disconnect?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
    delete?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
    connect?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
    update?: Prisma.FantasyRosterUpdateWithWhereUniqueWithoutPlayerInput | Prisma.FantasyRosterUpdateWithWhereUniqueWithoutPlayerInput[];
    updateMany?: Prisma.FantasyRosterUpdateManyWithWhereWithoutPlayerInput | Prisma.FantasyRosterUpdateManyWithWhereWithoutPlayerInput[];
    deleteMany?: Prisma.FantasyRosterScalarWhereInput | Prisma.FantasyRosterScalarWhereInput[];
};
export type FantasyRosterUncheckedUpdateManyWithoutPlayerNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyRosterCreateWithoutPlayerInput, Prisma.FantasyRosterUncheckedCreateWithoutPlayerInput> | Prisma.FantasyRosterCreateWithoutPlayerInput[] | Prisma.FantasyRosterUncheckedCreateWithoutPlayerInput[];
    connectOrCreate?: Prisma.FantasyRosterCreateOrConnectWithoutPlayerInput | Prisma.FantasyRosterCreateOrConnectWithoutPlayerInput[];
    upsert?: Prisma.FantasyRosterUpsertWithWhereUniqueWithoutPlayerInput | Prisma.FantasyRosterUpsertWithWhereUniqueWithoutPlayerInput[];
    createMany?: Prisma.FantasyRosterCreateManyPlayerInputEnvelope;
    set?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
    disconnect?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
    delete?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
    connect?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
    update?: Prisma.FantasyRosterUpdateWithWhereUniqueWithoutPlayerInput | Prisma.FantasyRosterUpdateWithWhereUniqueWithoutPlayerInput[];
    updateMany?: Prisma.FantasyRosterUpdateManyWithWhereWithoutPlayerInput | Prisma.FantasyRosterUpdateManyWithWhereWithoutPlayerInput[];
    deleteMany?: Prisma.FantasyRosterScalarWhereInput | Prisma.FantasyRosterScalarWhereInput[];
};
export type FantasyRosterCreateNestedManyWithoutLeagueInput = {
    create?: Prisma.XOR<Prisma.FantasyRosterCreateWithoutLeagueInput, Prisma.FantasyRosterUncheckedCreateWithoutLeagueInput> | Prisma.FantasyRosterCreateWithoutLeagueInput[] | Prisma.FantasyRosterUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.FantasyRosterCreateOrConnectWithoutLeagueInput | Prisma.FantasyRosterCreateOrConnectWithoutLeagueInput[];
    createMany?: Prisma.FantasyRosterCreateManyLeagueInputEnvelope;
    connect?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
};
export type FantasyRosterUncheckedCreateNestedManyWithoutLeagueInput = {
    create?: Prisma.XOR<Prisma.FantasyRosterCreateWithoutLeagueInput, Prisma.FantasyRosterUncheckedCreateWithoutLeagueInput> | Prisma.FantasyRosterCreateWithoutLeagueInput[] | Prisma.FantasyRosterUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.FantasyRosterCreateOrConnectWithoutLeagueInput | Prisma.FantasyRosterCreateOrConnectWithoutLeagueInput[];
    createMany?: Prisma.FantasyRosterCreateManyLeagueInputEnvelope;
    connect?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
};
export type FantasyRosterUpdateManyWithoutLeagueNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyRosterCreateWithoutLeagueInput, Prisma.FantasyRosterUncheckedCreateWithoutLeagueInput> | Prisma.FantasyRosterCreateWithoutLeagueInput[] | Prisma.FantasyRosterUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.FantasyRosterCreateOrConnectWithoutLeagueInput | Prisma.FantasyRosterCreateOrConnectWithoutLeagueInput[];
    upsert?: Prisma.FantasyRosterUpsertWithWhereUniqueWithoutLeagueInput | Prisma.FantasyRosterUpsertWithWhereUniqueWithoutLeagueInput[];
    createMany?: Prisma.FantasyRosterCreateManyLeagueInputEnvelope;
    set?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
    disconnect?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
    delete?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
    connect?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
    update?: Prisma.FantasyRosterUpdateWithWhereUniqueWithoutLeagueInput | Prisma.FantasyRosterUpdateWithWhereUniqueWithoutLeagueInput[];
    updateMany?: Prisma.FantasyRosterUpdateManyWithWhereWithoutLeagueInput | Prisma.FantasyRosterUpdateManyWithWhereWithoutLeagueInput[];
    deleteMany?: Prisma.FantasyRosterScalarWhereInput | Prisma.FantasyRosterScalarWhereInput[];
};
export type FantasyRosterUncheckedUpdateManyWithoutLeagueNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyRosterCreateWithoutLeagueInput, Prisma.FantasyRosterUncheckedCreateWithoutLeagueInput> | Prisma.FantasyRosterCreateWithoutLeagueInput[] | Prisma.FantasyRosterUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.FantasyRosterCreateOrConnectWithoutLeagueInput | Prisma.FantasyRosterCreateOrConnectWithoutLeagueInput[];
    upsert?: Prisma.FantasyRosterUpsertWithWhereUniqueWithoutLeagueInput | Prisma.FantasyRosterUpsertWithWhereUniqueWithoutLeagueInput[];
    createMany?: Prisma.FantasyRosterCreateManyLeagueInputEnvelope;
    set?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
    disconnect?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
    delete?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
    connect?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
    update?: Prisma.FantasyRosterUpdateWithWhereUniqueWithoutLeagueInput | Prisma.FantasyRosterUpdateWithWhereUniqueWithoutLeagueInput[];
    updateMany?: Prisma.FantasyRosterUpdateManyWithWhereWithoutLeagueInput | Prisma.FantasyRosterUpdateManyWithWhereWithoutLeagueInput[];
    deleteMany?: Prisma.FantasyRosterScalarWhereInput | Prisma.FantasyRosterScalarWhereInput[];
};
export type FantasyRosterCreateNestedManyWithoutTeamInput = {
    create?: Prisma.XOR<Prisma.FantasyRosterCreateWithoutTeamInput, Prisma.FantasyRosterUncheckedCreateWithoutTeamInput> | Prisma.FantasyRosterCreateWithoutTeamInput[] | Prisma.FantasyRosterUncheckedCreateWithoutTeamInput[];
    connectOrCreate?: Prisma.FantasyRosterCreateOrConnectWithoutTeamInput | Prisma.FantasyRosterCreateOrConnectWithoutTeamInput[];
    createMany?: Prisma.FantasyRosterCreateManyTeamInputEnvelope;
    connect?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
};
export type FantasyRosterUncheckedCreateNestedManyWithoutTeamInput = {
    create?: Prisma.XOR<Prisma.FantasyRosterCreateWithoutTeamInput, Prisma.FantasyRosterUncheckedCreateWithoutTeamInput> | Prisma.FantasyRosterCreateWithoutTeamInput[] | Prisma.FantasyRosterUncheckedCreateWithoutTeamInput[];
    connectOrCreate?: Prisma.FantasyRosterCreateOrConnectWithoutTeamInput | Prisma.FantasyRosterCreateOrConnectWithoutTeamInput[];
    createMany?: Prisma.FantasyRosterCreateManyTeamInputEnvelope;
    connect?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
};
export type FantasyRosterUpdateManyWithoutTeamNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyRosterCreateWithoutTeamInput, Prisma.FantasyRosterUncheckedCreateWithoutTeamInput> | Prisma.FantasyRosterCreateWithoutTeamInput[] | Prisma.FantasyRosterUncheckedCreateWithoutTeamInput[];
    connectOrCreate?: Prisma.FantasyRosterCreateOrConnectWithoutTeamInput | Prisma.FantasyRosterCreateOrConnectWithoutTeamInput[];
    upsert?: Prisma.FantasyRosterUpsertWithWhereUniqueWithoutTeamInput | Prisma.FantasyRosterUpsertWithWhereUniqueWithoutTeamInput[];
    createMany?: Prisma.FantasyRosterCreateManyTeamInputEnvelope;
    set?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
    disconnect?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
    delete?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
    connect?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
    update?: Prisma.FantasyRosterUpdateWithWhereUniqueWithoutTeamInput | Prisma.FantasyRosterUpdateWithWhereUniqueWithoutTeamInput[];
    updateMany?: Prisma.FantasyRosterUpdateManyWithWhereWithoutTeamInput | Prisma.FantasyRosterUpdateManyWithWhereWithoutTeamInput[];
    deleteMany?: Prisma.FantasyRosterScalarWhereInput | Prisma.FantasyRosterScalarWhereInput[];
};
export type FantasyRosterUncheckedUpdateManyWithoutTeamNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyRosterCreateWithoutTeamInput, Prisma.FantasyRosterUncheckedCreateWithoutTeamInput> | Prisma.FantasyRosterCreateWithoutTeamInput[] | Prisma.FantasyRosterUncheckedCreateWithoutTeamInput[];
    connectOrCreate?: Prisma.FantasyRosterCreateOrConnectWithoutTeamInput | Prisma.FantasyRosterCreateOrConnectWithoutTeamInput[];
    upsert?: Prisma.FantasyRosterUpsertWithWhereUniqueWithoutTeamInput | Prisma.FantasyRosterUpsertWithWhereUniqueWithoutTeamInput[];
    createMany?: Prisma.FantasyRosterCreateManyTeamInputEnvelope;
    set?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
    disconnect?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
    delete?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
    connect?: Prisma.FantasyRosterWhereUniqueInput | Prisma.FantasyRosterWhereUniqueInput[];
    update?: Prisma.FantasyRosterUpdateWithWhereUniqueWithoutTeamInput | Prisma.FantasyRosterUpdateWithWhereUniqueWithoutTeamInput[];
    updateMany?: Prisma.FantasyRosterUpdateManyWithWhereWithoutTeamInput | Prisma.FantasyRosterUpdateManyWithWhereWithoutTeamInput[];
    deleteMany?: Prisma.FantasyRosterScalarWhereInput | Prisma.FantasyRosterScalarWhereInput[];
};
export type FantasyRosterCreateWithoutPlayerInput = {
    id?: string;
    position?: string | null;
    isActive?: boolean | null;
    rosterDate?: Date | string | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutRostersInput;
    team?: Prisma.FantasyTeamCreateNestedOneWithoutRostersInput;
};
export type FantasyRosterUncheckedCreateWithoutPlayerInput = {
    id?: string;
    leagueId?: string | null;
    teamId?: string | null;
    position?: string | null;
    isActive?: boolean | null;
    rosterDate?: Date | string | null;
};
export type FantasyRosterCreateOrConnectWithoutPlayerInput = {
    where: Prisma.FantasyRosterWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyRosterCreateWithoutPlayerInput, Prisma.FantasyRosterUncheckedCreateWithoutPlayerInput>;
};
export type FantasyRosterCreateManyPlayerInputEnvelope = {
    data: Prisma.FantasyRosterCreateManyPlayerInput | Prisma.FantasyRosterCreateManyPlayerInput[];
    skipDuplicates?: boolean;
};
export type FantasyRosterUpsertWithWhereUniqueWithoutPlayerInput = {
    where: Prisma.FantasyRosterWhereUniqueInput;
    update: Prisma.XOR<Prisma.FantasyRosterUpdateWithoutPlayerInput, Prisma.FantasyRosterUncheckedUpdateWithoutPlayerInput>;
    create: Prisma.XOR<Prisma.FantasyRosterCreateWithoutPlayerInput, Prisma.FantasyRosterUncheckedCreateWithoutPlayerInput>;
};
export type FantasyRosterUpdateWithWhereUniqueWithoutPlayerInput = {
    where: Prisma.FantasyRosterWhereUniqueInput;
    data: Prisma.XOR<Prisma.FantasyRosterUpdateWithoutPlayerInput, Prisma.FantasyRosterUncheckedUpdateWithoutPlayerInput>;
};
export type FantasyRosterUpdateManyWithWhereWithoutPlayerInput = {
    where: Prisma.FantasyRosterScalarWhereInput;
    data: Prisma.XOR<Prisma.FantasyRosterUpdateManyMutationInput, Prisma.FantasyRosterUncheckedUpdateManyWithoutPlayerInput>;
};
export type FantasyRosterScalarWhereInput = {
    AND?: Prisma.FantasyRosterScalarWhereInput | Prisma.FantasyRosterScalarWhereInput[];
    OR?: Prisma.FantasyRosterScalarWhereInput[];
    NOT?: Prisma.FantasyRosterScalarWhereInput | Prisma.FantasyRosterScalarWhereInput[];
    id?: Prisma.UuidFilter<"FantasyRoster"> | string;
    leagueId?: Prisma.UuidNullableFilter<"FantasyRoster"> | string | null;
    teamId?: Prisma.UuidNullableFilter<"FantasyRoster"> | string | null;
    playerId?: Prisma.IntNullableFilter<"FantasyRoster"> | number | null;
    position?: Prisma.StringNullableFilter<"FantasyRoster"> | string | null;
    isActive?: Prisma.BoolNullableFilter<"FantasyRoster"> | boolean | null;
    rosterDate?: Prisma.DateTimeNullableFilter<"FantasyRoster"> | Date | string | null;
};
export type FantasyRosterCreateWithoutLeagueInput = {
    id?: string;
    position?: string | null;
    isActive?: boolean | null;
    rosterDate?: Date | string | null;
    team?: Prisma.FantasyTeamCreateNestedOneWithoutRostersInput;
    player?: Prisma.MlbPlayerCreateNestedOneWithoutFantasyRostersInput;
};
export type FantasyRosterUncheckedCreateWithoutLeagueInput = {
    id?: string;
    teamId?: string | null;
    playerId?: number | null;
    position?: string | null;
    isActive?: boolean | null;
    rosterDate?: Date | string | null;
};
export type FantasyRosterCreateOrConnectWithoutLeagueInput = {
    where: Prisma.FantasyRosterWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyRosterCreateWithoutLeagueInput, Prisma.FantasyRosterUncheckedCreateWithoutLeagueInput>;
};
export type FantasyRosterCreateManyLeagueInputEnvelope = {
    data: Prisma.FantasyRosterCreateManyLeagueInput | Prisma.FantasyRosterCreateManyLeagueInput[];
    skipDuplicates?: boolean;
};
export type FantasyRosterUpsertWithWhereUniqueWithoutLeagueInput = {
    where: Prisma.FantasyRosterWhereUniqueInput;
    update: Prisma.XOR<Prisma.FantasyRosterUpdateWithoutLeagueInput, Prisma.FantasyRosterUncheckedUpdateWithoutLeagueInput>;
    create: Prisma.XOR<Prisma.FantasyRosterCreateWithoutLeagueInput, Prisma.FantasyRosterUncheckedCreateWithoutLeagueInput>;
};
export type FantasyRosterUpdateWithWhereUniqueWithoutLeagueInput = {
    where: Prisma.FantasyRosterWhereUniqueInput;
    data: Prisma.XOR<Prisma.FantasyRosterUpdateWithoutLeagueInput, Prisma.FantasyRosterUncheckedUpdateWithoutLeagueInput>;
};
export type FantasyRosterUpdateManyWithWhereWithoutLeagueInput = {
    where: Prisma.FantasyRosterScalarWhereInput;
    data: Prisma.XOR<Prisma.FantasyRosterUpdateManyMutationInput, Prisma.FantasyRosterUncheckedUpdateManyWithoutLeagueInput>;
};
export type FantasyRosterCreateWithoutTeamInput = {
    id?: string;
    position?: string | null;
    isActive?: boolean | null;
    rosterDate?: Date | string | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutRostersInput;
    player?: Prisma.MlbPlayerCreateNestedOneWithoutFantasyRostersInput;
};
export type FantasyRosterUncheckedCreateWithoutTeamInput = {
    id?: string;
    leagueId?: string | null;
    playerId?: number | null;
    position?: string | null;
    isActive?: boolean | null;
    rosterDate?: Date | string | null;
};
export type FantasyRosterCreateOrConnectWithoutTeamInput = {
    where: Prisma.FantasyRosterWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyRosterCreateWithoutTeamInput, Prisma.FantasyRosterUncheckedCreateWithoutTeamInput>;
};
export type FantasyRosterCreateManyTeamInputEnvelope = {
    data: Prisma.FantasyRosterCreateManyTeamInput | Prisma.FantasyRosterCreateManyTeamInput[];
    skipDuplicates?: boolean;
};
export type FantasyRosterUpsertWithWhereUniqueWithoutTeamInput = {
    where: Prisma.FantasyRosterWhereUniqueInput;
    update: Prisma.XOR<Prisma.FantasyRosterUpdateWithoutTeamInput, Prisma.FantasyRosterUncheckedUpdateWithoutTeamInput>;
    create: Prisma.XOR<Prisma.FantasyRosterCreateWithoutTeamInput, Prisma.FantasyRosterUncheckedCreateWithoutTeamInput>;
};
export type FantasyRosterUpdateWithWhereUniqueWithoutTeamInput = {
    where: Prisma.FantasyRosterWhereUniqueInput;
    data: Prisma.XOR<Prisma.FantasyRosterUpdateWithoutTeamInput, Prisma.FantasyRosterUncheckedUpdateWithoutTeamInput>;
};
export type FantasyRosterUpdateManyWithWhereWithoutTeamInput = {
    where: Prisma.FantasyRosterScalarWhereInput;
    data: Prisma.XOR<Prisma.FantasyRosterUpdateManyMutationInput, Prisma.FantasyRosterUncheckedUpdateManyWithoutTeamInput>;
};
export type FantasyRosterCreateManyPlayerInput = {
    id?: string;
    leagueId?: string | null;
    teamId?: string | null;
    position?: string | null;
    isActive?: boolean | null;
    rosterDate?: Date | string | null;
};
export type FantasyRosterUpdateWithoutPlayerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    position?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    rosterDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutRostersNestedInput;
    team?: Prisma.FantasyTeamUpdateOneWithoutRostersNestedInput;
};
export type FantasyRosterUncheckedUpdateWithoutPlayerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    position?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    rosterDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type FantasyRosterUncheckedUpdateManyWithoutPlayerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    position?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    rosterDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type FantasyRosterCreateManyLeagueInput = {
    id?: string;
    teamId?: string | null;
    playerId?: number | null;
    position?: string | null;
    isActive?: boolean | null;
    rosterDate?: Date | string | null;
};
export type FantasyRosterUpdateWithoutLeagueInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    position?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    rosterDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    team?: Prisma.FantasyTeamUpdateOneWithoutRostersNestedInput;
    player?: Prisma.MlbPlayerUpdateOneWithoutFantasyRostersNestedInput;
};
export type FantasyRosterUncheckedUpdateWithoutLeagueInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    teamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    playerId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    position?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    rosterDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type FantasyRosterUncheckedUpdateManyWithoutLeagueInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    teamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    playerId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    position?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    rosterDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type FantasyRosterCreateManyTeamInput = {
    id?: string;
    leagueId?: string | null;
    playerId?: number | null;
    position?: string | null;
    isActive?: boolean | null;
    rosterDate?: Date | string | null;
};
export type FantasyRosterUpdateWithoutTeamInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    position?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    rosterDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutRostersNestedInput;
    player?: Prisma.MlbPlayerUpdateOneWithoutFantasyRostersNestedInput;
};
export type FantasyRosterUncheckedUpdateWithoutTeamInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    playerId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    position?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    rosterDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type FantasyRosterUncheckedUpdateManyWithoutTeamInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    playerId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    position?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    rosterDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type FantasyRosterSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    leagueId?: boolean;
    teamId?: boolean;
    playerId?: boolean;
    position?: boolean;
    isActive?: boolean;
    rosterDate?: boolean;
    league?: boolean | Prisma.FantasyRoster$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.FantasyRoster$teamArgs<ExtArgs>;
    player?: boolean | Prisma.FantasyRoster$playerArgs<ExtArgs>;
}, ExtArgs["result"]["fantasyRoster"]>;
export type FantasyRosterSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    leagueId?: boolean;
    teamId?: boolean;
    playerId?: boolean;
    position?: boolean;
    isActive?: boolean;
    rosterDate?: boolean;
    league?: boolean | Prisma.FantasyRoster$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.FantasyRoster$teamArgs<ExtArgs>;
    player?: boolean | Prisma.FantasyRoster$playerArgs<ExtArgs>;
}, ExtArgs["result"]["fantasyRoster"]>;
export type FantasyRosterSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    leagueId?: boolean;
    teamId?: boolean;
    playerId?: boolean;
    position?: boolean;
    isActive?: boolean;
    rosterDate?: boolean;
    league?: boolean | Prisma.FantasyRoster$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.FantasyRoster$teamArgs<ExtArgs>;
    player?: boolean | Prisma.FantasyRoster$playerArgs<ExtArgs>;
}, ExtArgs["result"]["fantasyRoster"]>;
export type FantasyRosterSelectScalar = {
    id?: boolean;
    leagueId?: boolean;
    teamId?: boolean;
    playerId?: boolean;
    position?: boolean;
    isActive?: boolean;
    rosterDate?: boolean;
};
export type FantasyRosterOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "leagueId" | "teamId" | "playerId" | "position" | "isActive" | "rosterDate", ExtArgs["result"]["fantasyRoster"]>;
export type FantasyRosterInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    league?: boolean | Prisma.FantasyRoster$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.FantasyRoster$teamArgs<ExtArgs>;
    player?: boolean | Prisma.FantasyRoster$playerArgs<ExtArgs>;
};
export type FantasyRosterIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    league?: boolean | Prisma.FantasyRoster$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.FantasyRoster$teamArgs<ExtArgs>;
    player?: boolean | Prisma.FantasyRoster$playerArgs<ExtArgs>;
};
export type FantasyRosterIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    league?: boolean | Prisma.FantasyRoster$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.FantasyRoster$teamArgs<ExtArgs>;
    player?: boolean | Prisma.FantasyRoster$playerArgs<ExtArgs>;
};
export type $FantasyRosterPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "FantasyRoster";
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
        position: string | null;
        isActive: boolean | null;
        rosterDate: Date | null;
    }, ExtArgs["result"]["fantasyRoster"]>;
    composites: {};
};
export type FantasyRosterGetPayload<S extends boolean | null | undefined | FantasyRosterDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$FantasyRosterPayload, S>;
export type FantasyRosterCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<FantasyRosterFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: FantasyRosterCountAggregateInputType | true;
};
export interface FantasyRosterDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['FantasyRoster'];
        meta: {
            name: 'FantasyRoster';
        };
    };
    findUnique<T extends FantasyRosterFindUniqueArgs>(args: Prisma.SelectSubset<T, FantasyRosterFindUniqueArgs<ExtArgs>>): Prisma.Prisma__FantasyRosterClient<runtime.Types.Result.GetResult<Prisma.$FantasyRosterPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends FantasyRosterFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, FantasyRosterFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__FantasyRosterClient<runtime.Types.Result.GetResult<Prisma.$FantasyRosterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends FantasyRosterFindFirstArgs>(args?: Prisma.SelectSubset<T, FantasyRosterFindFirstArgs<ExtArgs>>): Prisma.Prisma__FantasyRosterClient<runtime.Types.Result.GetResult<Prisma.$FantasyRosterPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends FantasyRosterFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, FantasyRosterFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__FantasyRosterClient<runtime.Types.Result.GetResult<Prisma.$FantasyRosterPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends FantasyRosterFindManyArgs>(args?: Prisma.SelectSubset<T, FantasyRosterFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyRosterPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends FantasyRosterCreateArgs>(args: Prisma.SelectSubset<T, FantasyRosterCreateArgs<ExtArgs>>): Prisma.Prisma__FantasyRosterClient<runtime.Types.Result.GetResult<Prisma.$FantasyRosterPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends FantasyRosterCreateManyArgs>(args?: Prisma.SelectSubset<T, FantasyRosterCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends FantasyRosterCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, FantasyRosterCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyRosterPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends FantasyRosterDeleteArgs>(args: Prisma.SelectSubset<T, FantasyRosterDeleteArgs<ExtArgs>>): Prisma.Prisma__FantasyRosterClient<runtime.Types.Result.GetResult<Prisma.$FantasyRosterPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends FantasyRosterUpdateArgs>(args: Prisma.SelectSubset<T, FantasyRosterUpdateArgs<ExtArgs>>): Prisma.Prisma__FantasyRosterClient<runtime.Types.Result.GetResult<Prisma.$FantasyRosterPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends FantasyRosterDeleteManyArgs>(args?: Prisma.SelectSubset<T, FantasyRosterDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends FantasyRosterUpdateManyArgs>(args: Prisma.SelectSubset<T, FantasyRosterUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends FantasyRosterUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, FantasyRosterUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyRosterPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends FantasyRosterUpsertArgs>(args: Prisma.SelectSubset<T, FantasyRosterUpsertArgs<ExtArgs>>): Prisma.Prisma__FantasyRosterClient<runtime.Types.Result.GetResult<Prisma.$FantasyRosterPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends FantasyRosterCountArgs>(args?: Prisma.Subset<T, FantasyRosterCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], FantasyRosterCountAggregateOutputType> : number>;
    aggregate<T extends FantasyRosterAggregateArgs>(args: Prisma.Subset<T, FantasyRosterAggregateArgs>): Prisma.PrismaPromise<GetFantasyRosterAggregateType<T>>;
    groupBy<T extends FantasyRosterGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: FantasyRosterGroupByArgs['orderBy'];
    } : {
        orderBy?: FantasyRosterGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, FantasyRosterGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFantasyRosterGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: FantasyRosterFieldRefs;
}
export interface Prisma__FantasyRosterClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    league<T extends Prisma.FantasyRoster$leagueArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyRoster$leagueArgs<ExtArgs>>): Prisma.Prisma__FantasyLeagueClient<runtime.Types.Result.GetResult<Prisma.$FantasyLeaguePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    team<T extends Prisma.FantasyRoster$teamArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyRoster$teamArgs<ExtArgs>>): Prisma.Prisma__FantasyTeamClient<runtime.Types.Result.GetResult<Prisma.$FantasyTeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    player<T extends Prisma.FantasyRoster$playerArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyRoster$playerArgs<ExtArgs>>): Prisma.Prisma__MlbPlayerClient<runtime.Types.Result.GetResult<Prisma.$MlbPlayerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface FantasyRosterFieldRefs {
    readonly id: Prisma.FieldRef<"FantasyRoster", 'String'>;
    readonly leagueId: Prisma.FieldRef<"FantasyRoster", 'String'>;
    readonly teamId: Prisma.FieldRef<"FantasyRoster", 'String'>;
    readonly playerId: Prisma.FieldRef<"FantasyRoster", 'Int'>;
    readonly position: Prisma.FieldRef<"FantasyRoster", 'String'>;
    readonly isActive: Prisma.FieldRef<"FantasyRoster", 'Boolean'>;
    readonly rosterDate: Prisma.FieldRef<"FantasyRoster", 'DateTime'>;
}
export type FantasyRosterFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyRosterSelect<ExtArgs> | null;
    omit?: Prisma.FantasyRosterOmit<ExtArgs> | null;
    include?: Prisma.FantasyRosterInclude<ExtArgs> | null;
    where: Prisma.FantasyRosterWhereUniqueInput;
};
export type FantasyRosterFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyRosterSelect<ExtArgs> | null;
    omit?: Prisma.FantasyRosterOmit<ExtArgs> | null;
    include?: Prisma.FantasyRosterInclude<ExtArgs> | null;
    where: Prisma.FantasyRosterWhereUniqueInput;
};
export type FantasyRosterFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FantasyRosterFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FantasyRosterFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FantasyRosterCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyRosterSelect<ExtArgs> | null;
    omit?: Prisma.FantasyRosterOmit<ExtArgs> | null;
    include?: Prisma.FantasyRosterInclude<ExtArgs> | null;
    data?: Prisma.XOR<Prisma.FantasyRosterCreateInput, Prisma.FantasyRosterUncheckedCreateInput>;
};
export type FantasyRosterCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.FantasyRosterCreateManyInput | Prisma.FantasyRosterCreateManyInput[];
    skipDuplicates?: boolean;
};
export type FantasyRosterCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyRosterSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FantasyRosterOmit<ExtArgs> | null;
    data: Prisma.FantasyRosterCreateManyInput | Prisma.FantasyRosterCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.FantasyRosterIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type FantasyRosterUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyRosterSelect<ExtArgs> | null;
    omit?: Prisma.FantasyRosterOmit<ExtArgs> | null;
    include?: Prisma.FantasyRosterInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FantasyRosterUpdateInput, Prisma.FantasyRosterUncheckedUpdateInput>;
    where: Prisma.FantasyRosterWhereUniqueInput;
};
export type FantasyRosterUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.FantasyRosterUpdateManyMutationInput, Prisma.FantasyRosterUncheckedUpdateManyInput>;
    where?: Prisma.FantasyRosterWhereInput;
    limit?: number;
};
export type FantasyRosterUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyRosterSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FantasyRosterOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FantasyRosterUpdateManyMutationInput, Prisma.FantasyRosterUncheckedUpdateManyInput>;
    where?: Prisma.FantasyRosterWhereInput;
    limit?: number;
    include?: Prisma.FantasyRosterIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type FantasyRosterUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyRosterSelect<ExtArgs> | null;
    omit?: Prisma.FantasyRosterOmit<ExtArgs> | null;
    include?: Prisma.FantasyRosterInclude<ExtArgs> | null;
    where: Prisma.FantasyRosterWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyRosterCreateInput, Prisma.FantasyRosterUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.FantasyRosterUpdateInput, Prisma.FantasyRosterUncheckedUpdateInput>;
};
export type FantasyRosterDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyRosterSelect<ExtArgs> | null;
    omit?: Prisma.FantasyRosterOmit<ExtArgs> | null;
    include?: Prisma.FantasyRosterInclude<ExtArgs> | null;
    where: Prisma.FantasyRosterWhereUniqueInput;
};
export type FantasyRosterDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyRosterWhereInput;
    limit?: number;
};
export type FantasyRoster$leagueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyLeagueSelect<ExtArgs> | null;
    omit?: Prisma.FantasyLeagueOmit<ExtArgs> | null;
    include?: Prisma.FantasyLeagueInclude<ExtArgs> | null;
    where?: Prisma.FantasyLeagueWhereInput;
};
export type FantasyRoster$teamArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTeamSelect<ExtArgs> | null;
    omit?: Prisma.FantasyTeamOmit<ExtArgs> | null;
    include?: Prisma.FantasyTeamInclude<ExtArgs> | null;
    where?: Prisma.FantasyTeamWhereInput;
};
export type FantasyRoster$playerArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbPlayerSelect<ExtArgs> | null;
    omit?: Prisma.MlbPlayerOmit<ExtArgs> | null;
    include?: Prisma.MlbPlayerInclude<ExtArgs> | null;
    where?: Prisma.MlbPlayerWhereInput;
};
export type FantasyRosterDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyRosterSelect<ExtArgs> | null;
    omit?: Prisma.FantasyRosterOmit<ExtArgs> | null;
    include?: Prisma.FantasyRosterInclude<ExtArgs> | null;
};
export {};
