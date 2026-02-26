import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type FantasyMatchupModel = runtime.Types.Result.DefaultSelection<Prisma.$FantasyMatchupPayload>;
export type AggregateFantasyMatchup = {
    _count: FantasyMatchupCountAggregateOutputType | null;
    _avg: FantasyMatchupAvgAggregateOutputType | null;
    _sum: FantasyMatchupSumAggregateOutputType | null;
    _min: FantasyMatchupMinAggregateOutputType | null;
    _max: FantasyMatchupMaxAggregateOutputType | null;
};
export type FantasyMatchupAvgAggregateOutputType = {
    week: number | null;
    teamAWins: number | null;
    teamBWins: number | null;
};
export type FantasyMatchupSumAggregateOutputType = {
    week: number | null;
    teamAWins: number | null;
    teamBWins: number | null;
};
export type FantasyMatchupMinAggregateOutputType = {
    matchupId: string | null;
    leagueId: string | null;
    week: number | null;
    teamA: string | null;
    teamB: string | null;
    teamAWins: number | null;
    teamBWins: number | null;
};
export type FantasyMatchupMaxAggregateOutputType = {
    matchupId: string | null;
    leagueId: string | null;
    week: number | null;
    teamA: string | null;
    teamB: string | null;
    teamAWins: number | null;
    teamBWins: number | null;
};
export type FantasyMatchupCountAggregateOutputType = {
    matchupId: number;
    leagueId: number;
    week: number;
    teamA: number;
    teamB: number;
    teamAWins: number;
    teamBWins: number;
    _all: number;
};
export type FantasyMatchupAvgAggregateInputType = {
    week?: true;
    teamAWins?: true;
    teamBWins?: true;
};
export type FantasyMatchupSumAggregateInputType = {
    week?: true;
    teamAWins?: true;
    teamBWins?: true;
};
export type FantasyMatchupMinAggregateInputType = {
    matchupId?: true;
    leagueId?: true;
    week?: true;
    teamA?: true;
    teamB?: true;
    teamAWins?: true;
    teamBWins?: true;
};
export type FantasyMatchupMaxAggregateInputType = {
    matchupId?: true;
    leagueId?: true;
    week?: true;
    teamA?: true;
    teamB?: true;
    teamAWins?: true;
    teamBWins?: true;
};
export type FantasyMatchupCountAggregateInputType = {
    matchupId?: true;
    leagueId?: true;
    week?: true;
    teamA?: true;
    teamB?: true;
    teamAWins?: true;
    teamBWins?: true;
    _all?: true;
};
export type FantasyMatchupAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyMatchupWhereInput;
    orderBy?: Prisma.FantasyMatchupOrderByWithRelationInput | Prisma.FantasyMatchupOrderByWithRelationInput[];
    cursor?: Prisma.FantasyMatchupWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | FantasyMatchupCountAggregateInputType;
    _avg?: FantasyMatchupAvgAggregateInputType;
    _sum?: FantasyMatchupSumAggregateInputType;
    _min?: FantasyMatchupMinAggregateInputType;
    _max?: FantasyMatchupMaxAggregateInputType;
};
export type GetFantasyMatchupAggregateType<T extends FantasyMatchupAggregateArgs> = {
    [P in keyof T & keyof AggregateFantasyMatchup]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateFantasyMatchup[P]> : Prisma.GetScalarType<T[P], AggregateFantasyMatchup[P]>;
};
export type FantasyMatchupGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyMatchupWhereInput;
    orderBy?: Prisma.FantasyMatchupOrderByWithAggregationInput | Prisma.FantasyMatchupOrderByWithAggregationInput[];
    by: Prisma.FantasyMatchupScalarFieldEnum[] | Prisma.FantasyMatchupScalarFieldEnum;
    having?: Prisma.FantasyMatchupScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: FantasyMatchupCountAggregateInputType | true;
    _avg?: FantasyMatchupAvgAggregateInputType;
    _sum?: FantasyMatchupSumAggregateInputType;
    _min?: FantasyMatchupMinAggregateInputType;
    _max?: FantasyMatchupMaxAggregateInputType;
};
export type FantasyMatchupGroupByOutputType = {
    matchupId: string;
    leagueId: string | null;
    week: number | null;
    teamA: string | null;
    teamB: string | null;
    teamAWins: number | null;
    teamBWins: number | null;
    _count: FantasyMatchupCountAggregateOutputType | null;
    _avg: FantasyMatchupAvgAggregateOutputType | null;
    _sum: FantasyMatchupSumAggregateOutputType | null;
    _min: FantasyMatchupMinAggregateOutputType | null;
    _max: FantasyMatchupMaxAggregateOutputType | null;
};
type GetFantasyMatchupGroupByPayload<T extends FantasyMatchupGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<FantasyMatchupGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof FantasyMatchupGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], FantasyMatchupGroupByOutputType[P]> : Prisma.GetScalarType<T[P], FantasyMatchupGroupByOutputType[P]>;
}>>;
export type FantasyMatchupWhereInput = {
    AND?: Prisma.FantasyMatchupWhereInput | Prisma.FantasyMatchupWhereInput[];
    OR?: Prisma.FantasyMatchupWhereInput[];
    NOT?: Prisma.FantasyMatchupWhereInput | Prisma.FantasyMatchupWhereInput[];
    matchupId?: Prisma.UuidFilter<"FantasyMatchup"> | string;
    leagueId?: Prisma.UuidNullableFilter<"FantasyMatchup"> | string | null;
    week?: Prisma.IntNullableFilter<"FantasyMatchup"> | number | null;
    teamA?: Prisma.UuidNullableFilter<"FantasyMatchup"> | string | null;
    teamB?: Prisma.UuidNullableFilter<"FantasyMatchup"> | string | null;
    teamAWins?: Prisma.IntNullableFilter<"FantasyMatchup"> | number | null;
    teamBWins?: Prisma.IntNullableFilter<"FantasyMatchup"> | number | null;
    league?: Prisma.XOR<Prisma.FantasyLeagueNullableScalarRelationFilter, Prisma.FantasyLeagueWhereInput> | null;
    teamARef?: Prisma.XOR<Prisma.FantasyTeamNullableScalarRelationFilter, Prisma.FantasyTeamWhereInput> | null;
    teamBRef?: Prisma.XOR<Prisma.FantasyTeamNullableScalarRelationFilter, Prisma.FantasyTeamWhereInput> | null;
};
export type FantasyMatchupOrderByWithRelationInput = {
    matchupId?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrderInput | Prisma.SortOrder;
    week?: Prisma.SortOrderInput | Prisma.SortOrder;
    teamA?: Prisma.SortOrderInput | Prisma.SortOrder;
    teamB?: Prisma.SortOrderInput | Prisma.SortOrder;
    teamAWins?: Prisma.SortOrderInput | Prisma.SortOrder;
    teamBWins?: Prisma.SortOrderInput | Prisma.SortOrder;
    league?: Prisma.FantasyLeagueOrderByWithRelationInput;
    teamARef?: Prisma.FantasyTeamOrderByWithRelationInput;
    teamBRef?: Prisma.FantasyTeamOrderByWithRelationInput;
};
export type FantasyMatchupWhereUniqueInput = Prisma.AtLeast<{
    matchupId?: string;
    AND?: Prisma.FantasyMatchupWhereInput | Prisma.FantasyMatchupWhereInput[];
    OR?: Prisma.FantasyMatchupWhereInput[];
    NOT?: Prisma.FantasyMatchupWhereInput | Prisma.FantasyMatchupWhereInput[];
    leagueId?: Prisma.UuidNullableFilter<"FantasyMatchup"> | string | null;
    week?: Prisma.IntNullableFilter<"FantasyMatchup"> | number | null;
    teamA?: Prisma.UuidNullableFilter<"FantasyMatchup"> | string | null;
    teamB?: Prisma.UuidNullableFilter<"FantasyMatchup"> | string | null;
    teamAWins?: Prisma.IntNullableFilter<"FantasyMatchup"> | number | null;
    teamBWins?: Prisma.IntNullableFilter<"FantasyMatchup"> | number | null;
    league?: Prisma.XOR<Prisma.FantasyLeagueNullableScalarRelationFilter, Prisma.FantasyLeagueWhereInput> | null;
    teamARef?: Prisma.XOR<Prisma.FantasyTeamNullableScalarRelationFilter, Prisma.FantasyTeamWhereInput> | null;
    teamBRef?: Prisma.XOR<Prisma.FantasyTeamNullableScalarRelationFilter, Prisma.FantasyTeamWhereInput> | null;
}, "matchupId">;
export type FantasyMatchupOrderByWithAggregationInput = {
    matchupId?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrderInput | Prisma.SortOrder;
    week?: Prisma.SortOrderInput | Prisma.SortOrder;
    teamA?: Prisma.SortOrderInput | Prisma.SortOrder;
    teamB?: Prisma.SortOrderInput | Prisma.SortOrder;
    teamAWins?: Prisma.SortOrderInput | Prisma.SortOrder;
    teamBWins?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.FantasyMatchupCountOrderByAggregateInput;
    _avg?: Prisma.FantasyMatchupAvgOrderByAggregateInput;
    _max?: Prisma.FantasyMatchupMaxOrderByAggregateInput;
    _min?: Prisma.FantasyMatchupMinOrderByAggregateInput;
    _sum?: Prisma.FantasyMatchupSumOrderByAggregateInput;
};
export type FantasyMatchupScalarWhereWithAggregatesInput = {
    AND?: Prisma.FantasyMatchupScalarWhereWithAggregatesInput | Prisma.FantasyMatchupScalarWhereWithAggregatesInput[];
    OR?: Prisma.FantasyMatchupScalarWhereWithAggregatesInput[];
    NOT?: Prisma.FantasyMatchupScalarWhereWithAggregatesInput | Prisma.FantasyMatchupScalarWhereWithAggregatesInput[];
    matchupId?: Prisma.UuidWithAggregatesFilter<"FantasyMatchup"> | string;
    leagueId?: Prisma.UuidNullableWithAggregatesFilter<"FantasyMatchup"> | string | null;
    week?: Prisma.IntNullableWithAggregatesFilter<"FantasyMatchup"> | number | null;
    teamA?: Prisma.UuidNullableWithAggregatesFilter<"FantasyMatchup"> | string | null;
    teamB?: Prisma.UuidNullableWithAggregatesFilter<"FantasyMatchup"> | string | null;
    teamAWins?: Prisma.IntNullableWithAggregatesFilter<"FantasyMatchup"> | number | null;
    teamBWins?: Prisma.IntNullableWithAggregatesFilter<"FantasyMatchup"> | number | null;
};
export type FantasyMatchupCreateInput = {
    matchupId?: string;
    week?: number | null;
    teamAWins?: number | null;
    teamBWins?: number | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutMatchupsInput;
    teamARef?: Prisma.FantasyTeamCreateNestedOneWithoutMatchupsAInput;
    teamBRef?: Prisma.FantasyTeamCreateNestedOneWithoutMatchupsBInput;
};
export type FantasyMatchupUncheckedCreateInput = {
    matchupId?: string;
    leagueId?: string | null;
    week?: number | null;
    teamA?: string | null;
    teamB?: string | null;
    teamAWins?: number | null;
    teamBWins?: number | null;
};
export type FantasyMatchupUpdateInput = {
    matchupId?: Prisma.StringFieldUpdateOperationsInput | string;
    week?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamAWins?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamBWins?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutMatchupsNestedInput;
    teamARef?: Prisma.FantasyTeamUpdateOneWithoutMatchupsANestedInput;
    teamBRef?: Prisma.FantasyTeamUpdateOneWithoutMatchupsBNestedInput;
};
export type FantasyMatchupUncheckedUpdateInput = {
    matchupId?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    week?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamA?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamB?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamAWins?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamBWins?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type FantasyMatchupCreateManyInput = {
    matchupId?: string;
    leagueId?: string | null;
    week?: number | null;
    teamA?: string | null;
    teamB?: string | null;
    teamAWins?: number | null;
    teamBWins?: number | null;
};
export type FantasyMatchupUpdateManyMutationInput = {
    matchupId?: Prisma.StringFieldUpdateOperationsInput | string;
    week?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamAWins?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamBWins?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type FantasyMatchupUncheckedUpdateManyInput = {
    matchupId?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    week?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamA?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamB?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamAWins?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamBWins?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type FantasyMatchupListRelationFilter = {
    every?: Prisma.FantasyMatchupWhereInput;
    some?: Prisma.FantasyMatchupWhereInput;
    none?: Prisma.FantasyMatchupWhereInput;
};
export type FantasyMatchupOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type FantasyMatchupCountOrderByAggregateInput = {
    matchupId?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrder;
    week?: Prisma.SortOrder;
    teamA?: Prisma.SortOrder;
    teamB?: Prisma.SortOrder;
    teamAWins?: Prisma.SortOrder;
    teamBWins?: Prisma.SortOrder;
};
export type FantasyMatchupAvgOrderByAggregateInput = {
    week?: Prisma.SortOrder;
    teamAWins?: Prisma.SortOrder;
    teamBWins?: Prisma.SortOrder;
};
export type FantasyMatchupMaxOrderByAggregateInput = {
    matchupId?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrder;
    week?: Prisma.SortOrder;
    teamA?: Prisma.SortOrder;
    teamB?: Prisma.SortOrder;
    teamAWins?: Prisma.SortOrder;
    teamBWins?: Prisma.SortOrder;
};
export type FantasyMatchupMinOrderByAggregateInput = {
    matchupId?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrder;
    week?: Prisma.SortOrder;
    teamA?: Prisma.SortOrder;
    teamB?: Prisma.SortOrder;
    teamAWins?: Prisma.SortOrder;
    teamBWins?: Prisma.SortOrder;
};
export type FantasyMatchupSumOrderByAggregateInput = {
    week?: Prisma.SortOrder;
    teamAWins?: Prisma.SortOrder;
    teamBWins?: Prisma.SortOrder;
};
export type FantasyMatchupCreateNestedManyWithoutLeagueInput = {
    create?: Prisma.XOR<Prisma.FantasyMatchupCreateWithoutLeagueInput, Prisma.FantasyMatchupUncheckedCreateWithoutLeagueInput> | Prisma.FantasyMatchupCreateWithoutLeagueInput[] | Prisma.FantasyMatchupUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.FantasyMatchupCreateOrConnectWithoutLeagueInput | Prisma.FantasyMatchupCreateOrConnectWithoutLeagueInput[];
    createMany?: Prisma.FantasyMatchupCreateManyLeagueInputEnvelope;
    connect?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
};
export type FantasyMatchupUncheckedCreateNestedManyWithoutLeagueInput = {
    create?: Prisma.XOR<Prisma.FantasyMatchupCreateWithoutLeagueInput, Prisma.FantasyMatchupUncheckedCreateWithoutLeagueInput> | Prisma.FantasyMatchupCreateWithoutLeagueInput[] | Prisma.FantasyMatchupUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.FantasyMatchupCreateOrConnectWithoutLeagueInput | Prisma.FantasyMatchupCreateOrConnectWithoutLeagueInput[];
    createMany?: Prisma.FantasyMatchupCreateManyLeagueInputEnvelope;
    connect?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
};
export type FantasyMatchupUpdateManyWithoutLeagueNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyMatchupCreateWithoutLeagueInput, Prisma.FantasyMatchupUncheckedCreateWithoutLeagueInput> | Prisma.FantasyMatchupCreateWithoutLeagueInput[] | Prisma.FantasyMatchupUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.FantasyMatchupCreateOrConnectWithoutLeagueInput | Prisma.FantasyMatchupCreateOrConnectWithoutLeagueInput[];
    upsert?: Prisma.FantasyMatchupUpsertWithWhereUniqueWithoutLeagueInput | Prisma.FantasyMatchupUpsertWithWhereUniqueWithoutLeagueInput[];
    createMany?: Prisma.FantasyMatchupCreateManyLeagueInputEnvelope;
    set?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
    disconnect?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
    delete?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
    connect?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
    update?: Prisma.FantasyMatchupUpdateWithWhereUniqueWithoutLeagueInput | Prisma.FantasyMatchupUpdateWithWhereUniqueWithoutLeagueInput[];
    updateMany?: Prisma.FantasyMatchupUpdateManyWithWhereWithoutLeagueInput | Prisma.FantasyMatchupUpdateManyWithWhereWithoutLeagueInput[];
    deleteMany?: Prisma.FantasyMatchupScalarWhereInput | Prisma.FantasyMatchupScalarWhereInput[];
};
export type FantasyMatchupUncheckedUpdateManyWithoutLeagueNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyMatchupCreateWithoutLeagueInput, Prisma.FantasyMatchupUncheckedCreateWithoutLeagueInput> | Prisma.FantasyMatchupCreateWithoutLeagueInput[] | Prisma.FantasyMatchupUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.FantasyMatchupCreateOrConnectWithoutLeagueInput | Prisma.FantasyMatchupCreateOrConnectWithoutLeagueInput[];
    upsert?: Prisma.FantasyMatchupUpsertWithWhereUniqueWithoutLeagueInput | Prisma.FantasyMatchupUpsertWithWhereUniqueWithoutLeagueInput[];
    createMany?: Prisma.FantasyMatchupCreateManyLeagueInputEnvelope;
    set?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
    disconnect?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
    delete?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
    connect?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
    update?: Prisma.FantasyMatchupUpdateWithWhereUniqueWithoutLeagueInput | Prisma.FantasyMatchupUpdateWithWhereUniqueWithoutLeagueInput[];
    updateMany?: Prisma.FantasyMatchupUpdateManyWithWhereWithoutLeagueInput | Prisma.FantasyMatchupUpdateManyWithWhereWithoutLeagueInput[];
    deleteMany?: Prisma.FantasyMatchupScalarWhereInput | Prisma.FantasyMatchupScalarWhereInput[];
};
export type FantasyMatchupCreateNestedManyWithoutTeamARefInput = {
    create?: Prisma.XOR<Prisma.FantasyMatchupCreateWithoutTeamARefInput, Prisma.FantasyMatchupUncheckedCreateWithoutTeamARefInput> | Prisma.FantasyMatchupCreateWithoutTeamARefInput[] | Prisma.FantasyMatchupUncheckedCreateWithoutTeamARefInput[];
    connectOrCreate?: Prisma.FantasyMatchupCreateOrConnectWithoutTeamARefInput | Prisma.FantasyMatchupCreateOrConnectWithoutTeamARefInput[];
    createMany?: Prisma.FantasyMatchupCreateManyTeamARefInputEnvelope;
    connect?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
};
export type FantasyMatchupCreateNestedManyWithoutTeamBRefInput = {
    create?: Prisma.XOR<Prisma.FantasyMatchupCreateWithoutTeamBRefInput, Prisma.FantasyMatchupUncheckedCreateWithoutTeamBRefInput> | Prisma.FantasyMatchupCreateWithoutTeamBRefInput[] | Prisma.FantasyMatchupUncheckedCreateWithoutTeamBRefInput[];
    connectOrCreate?: Prisma.FantasyMatchupCreateOrConnectWithoutTeamBRefInput | Prisma.FantasyMatchupCreateOrConnectWithoutTeamBRefInput[];
    createMany?: Prisma.FantasyMatchupCreateManyTeamBRefInputEnvelope;
    connect?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
};
export type FantasyMatchupUncheckedCreateNestedManyWithoutTeamARefInput = {
    create?: Prisma.XOR<Prisma.FantasyMatchupCreateWithoutTeamARefInput, Prisma.FantasyMatchupUncheckedCreateWithoutTeamARefInput> | Prisma.FantasyMatchupCreateWithoutTeamARefInput[] | Prisma.FantasyMatchupUncheckedCreateWithoutTeamARefInput[];
    connectOrCreate?: Prisma.FantasyMatchupCreateOrConnectWithoutTeamARefInput | Prisma.FantasyMatchupCreateOrConnectWithoutTeamARefInput[];
    createMany?: Prisma.FantasyMatchupCreateManyTeamARefInputEnvelope;
    connect?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
};
export type FantasyMatchupUncheckedCreateNestedManyWithoutTeamBRefInput = {
    create?: Prisma.XOR<Prisma.FantasyMatchupCreateWithoutTeamBRefInput, Prisma.FantasyMatchupUncheckedCreateWithoutTeamBRefInput> | Prisma.FantasyMatchupCreateWithoutTeamBRefInput[] | Prisma.FantasyMatchupUncheckedCreateWithoutTeamBRefInput[];
    connectOrCreate?: Prisma.FantasyMatchupCreateOrConnectWithoutTeamBRefInput | Prisma.FantasyMatchupCreateOrConnectWithoutTeamBRefInput[];
    createMany?: Prisma.FantasyMatchupCreateManyTeamBRefInputEnvelope;
    connect?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
};
export type FantasyMatchupUpdateManyWithoutTeamARefNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyMatchupCreateWithoutTeamARefInput, Prisma.FantasyMatchupUncheckedCreateWithoutTeamARefInput> | Prisma.FantasyMatchupCreateWithoutTeamARefInput[] | Prisma.FantasyMatchupUncheckedCreateWithoutTeamARefInput[];
    connectOrCreate?: Prisma.FantasyMatchupCreateOrConnectWithoutTeamARefInput | Prisma.FantasyMatchupCreateOrConnectWithoutTeamARefInput[];
    upsert?: Prisma.FantasyMatchupUpsertWithWhereUniqueWithoutTeamARefInput | Prisma.FantasyMatchupUpsertWithWhereUniqueWithoutTeamARefInput[];
    createMany?: Prisma.FantasyMatchupCreateManyTeamARefInputEnvelope;
    set?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
    disconnect?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
    delete?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
    connect?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
    update?: Prisma.FantasyMatchupUpdateWithWhereUniqueWithoutTeamARefInput | Prisma.FantasyMatchupUpdateWithWhereUniqueWithoutTeamARefInput[];
    updateMany?: Prisma.FantasyMatchupUpdateManyWithWhereWithoutTeamARefInput | Prisma.FantasyMatchupUpdateManyWithWhereWithoutTeamARefInput[];
    deleteMany?: Prisma.FantasyMatchupScalarWhereInput | Prisma.FantasyMatchupScalarWhereInput[];
};
export type FantasyMatchupUpdateManyWithoutTeamBRefNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyMatchupCreateWithoutTeamBRefInput, Prisma.FantasyMatchupUncheckedCreateWithoutTeamBRefInput> | Prisma.FantasyMatchupCreateWithoutTeamBRefInput[] | Prisma.FantasyMatchupUncheckedCreateWithoutTeamBRefInput[];
    connectOrCreate?: Prisma.FantasyMatchupCreateOrConnectWithoutTeamBRefInput | Prisma.FantasyMatchupCreateOrConnectWithoutTeamBRefInput[];
    upsert?: Prisma.FantasyMatchupUpsertWithWhereUniqueWithoutTeamBRefInput | Prisma.FantasyMatchupUpsertWithWhereUniqueWithoutTeamBRefInput[];
    createMany?: Prisma.FantasyMatchupCreateManyTeamBRefInputEnvelope;
    set?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
    disconnect?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
    delete?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
    connect?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
    update?: Prisma.FantasyMatchupUpdateWithWhereUniqueWithoutTeamBRefInput | Prisma.FantasyMatchupUpdateWithWhereUniqueWithoutTeamBRefInput[];
    updateMany?: Prisma.FantasyMatchupUpdateManyWithWhereWithoutTeamBRefInput | Prisma.FantasyMatchupUpdateManyWithWhereWithoutTeamBRefInput[];
    deleteMany?: Prisma.FantasyMatchupScalarWhereInput | Prisma.FantasyMatchupScalarWhereInput[];
};
export type FantasyMatchupUncheckedUpdateManyWithoutTeamARefNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyMatchupCreateWithoutTeamARefInput, Prisma.FantasyMatchupUncheckedCreateWithoutTeamARefInput> | Prisma.FantasyMatchupCreateWithoutTeamARefInput[] | Prisma.FantasyMatchupUncheckedCreateWithoutTeamARefInput[];
    connectOrCreate?: Prisma.FantasyMatchupCreateOrConnectWithoutTeamARefInput | Prisma.FantasyMatchupCreateOrConnectWithoutTeamARefInput[];
    upsert?: Prisma.FantasyMatchupUpsertWithWhereUniqueWithoutTeamARefInput | Prisma.FantasyMatchupUpsertWithWhereUniqueWithoutTeamARefInput[];
    createMany?: Prisma.FantasyMatchupCreateManyTeamARefInputEnvelope;
    set?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
    disconnect?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
    delete?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
    connect?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
    update?: Prisma.FantasyMatchupUpdateWithWhereUniqueWithoutTeamARefInput | Prisma.FantasyMatchupUpdateWithWhereUniqueWithoutTeamARefInput[];
    updateMany?: Prisma.FantasyMatchupUpdateManyWithWhereWithoutTeamARefInput | Prisma.FantasyMatchupUpdateManyWithWhereWithoutTeamARefInput[];
    deleteMany?: Prisma.FantasyMatchupScalarWhereInput | Prisma.FantasyMatchupScalarWhereInput[];
};
export type FantasyMatchupUncheckedUpdateManyWithoutTeamBRefNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyMatchupCreateWithoutTeamBRefInput, Prisma.FantasyMatchupUncheckedCreateWithoutTeamBRefInput> | Prisma.FantasyMatchupCreateWithoutTeamBRefInput[] | Prisma.FantasyMatchupUncheckedCreateWithoutTeamBRefInput[];
    connectOrCreate?: Prisma.FantasyMatchupCreateOrConnectWithoutTeamBRefInput | Prisma.FantasyMatchupCreateOrConnectWithoutTeamBRefInput[];
    upsert?: Prisma.FantasyMatchupUpsertWithWhereUniqueWithoutTeamBRefInput | Prisma.FantasyMatchupUpsertWithWhereUniqueWithoutTeamBRefInput[];
    createMany?: Prisma.FantasyMatchupCreateManyTeamBRefInputEnvelope;
    set?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
    disconnect?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
    delete?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
    connect?: Prisma.FantasyMatchupWhereUniqueInput | Prisma.FantasyMatchupWhereUniqueInput[];
    update?: Prisma.FantasyMatchupUpdateWithWhereUniqueWithoutTeamBRefInput | Prisma.FantasyMatchupUpdateWithWhereUniqueWithoutTeamBRefInput[];
    updateMany?: Prisma.FantasyMatchupUpdateManyWithWhereWithoutTeamBRefInput | Prisma.FantasyMatchupUpdateManyWithWhereWithoutTeamBRefInput[];
    deleteMany?: Prisma.FantasyMatchupScalarWhereInput | Prisma.FantasyMatchupScalarWhereInput[];
};
export type FantasyMatchupCreateWithoutLeagueInput = {
    matchupId?: string;
    week?: number | null;
    teamAWins?: number | null;
    teamBWins?: number | null;
    teamARef?: Prisma.FantasyTeamCreateNestedOneWithoutMatchupsAInput;
    teamBRef?: Prisma.FantasyTeamCreateNestedOneWithoutMatchupsBInput;
};
export type FantasyMatchupUncheckedCreateWithoutLeagueInput = {
    matchupId?: string;
    week?: number | null;
    teamA?: string | null;
    teamB?: string | null;
    teamAWins?: number | null;
    teamBWins?: number | null;
};
export type FantasyMatchupCreateOrConnectWithoutLeagueInput = {
    where: Prisma.FantasyMatchupWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyMatchupCreateWithoutLeagueInput, Prisma.FantasyMatchupUncheckedCreateWithoutLeagueInput>;
};
export type FantasyMatchupCreateManyLeagueInputEnvelope = {
    data: Prisma.FantasyMatchupCreateManyLeagueInput | Prisma.FantasyMatchupCreateManyLeagueInput[];
    skipDuplicates?: boolean;
};
export type FantasyMatchupUpsertWithWhereUniqueWithoutLeagueInput = {
    where: Prisma.FantasyMatchupWhereUniqueInput;
    update: Prisma.XOR<Prisma.FantasyMatchupUpdateWithoutLeagueInput, Prisma.FantasyMatchupUncheckedUpdateWithoutLeagueInput>;
    create: Prisma.XOR<Prisma.FantasyMatchupCreateWithoutLeagueInput, Prisma.FantasyMatchupUncheckedCreateWithoutLeagueInput>;
};
export type FantasyMatchupUpdateWithWhereUniqueWithoutLeagueInput = {
    where: Prisma.FantasyMatchupWhereUniqueInput;
    data: Prisma.XOR<Prisma.FantasyMatchupUpdateWithoutLeagueInput, Prisma.FantasyMatchupUncheckedUpdateWithoutLeagueInput>;
};
export type FantasyMatchupUpdateManyWithWhereWithoutLeagueInput = {
    where: Prisma.FantasyMatchupScalarWhereInput;
    data: Prisma.XOR<Prisma.FantasyMatchupUpdateManyMutationInput, Prisma.FantasyMatchupUncheckedUpdateManyWithoutLeagueInput>;
};
export type FantasyMatchupScalarWhereInput = {
    AND?: Prisma.FantasyMatchupScalarWhereInput | Prisma.FantasyMatchupScalarWhereInput[];
    OR?: Prisma.FantasyMatchupScalarWhereInput[];
    NOT?: Prisma.FantasyMatchupScalarWhereInput | Prisma.FantasyMatchupScalarWhereInput[];
    matchupId?: Prisma.UuidFilter<"FantasyMatchup"> | string;
    leagueId?: Prisma.UuidNullableFilter<"FantasyMatchup"> | string | null;
    week?: Prisma.IntNullableFilter<"FantasyMatchup"> | number | null;
    teamA?: Prisma.UuidNullableFilter<"FantasyMatchup"> | string | null;
    teamB?: Prisma.UuidNullableFilter<"FantasyMatchup"> | string | null;
    teamAWins?: Prisma.IntNullableFilter<"FantasyMatchup"> | number | null;
    teamBWins?: Prisma.IntNullableFilter<"FantasyMatchup"> | number | null;
};
export type FantasyMatchupCreateWithoutTeamARefInput = {
    matchupId?: string;
    week?: number | null;
    teamAWins?: number | null;
    teamBWins?: number | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutMatchupsInput;
    teamBRef?: Prisma.FantasyTeamCreateNestedOneWithoutMatchupsBInput;
};
export type FantasyMatchupUncheckedCreateWithoutTeamARefInput = {
    matchupId?: string;
    leagueId?: string | null;
    week?: number | null;
    teamB?: string | null;
    teamAWins?: number | null;
    teamBWins?: number | null;
};
export type FantasyMatchupCreateOrConnectWithoutTeamARefInput = {
    where: Prisma.FantasyMatchupWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyMatchupCreateWithoutTeamARefInput, Prisma.FantasyMatchupUncheckedCreateWithoutTeamARefInput>;
};
export type FantasyMatchupCreateManyTeamARefInputEnvelope = {
    data: Prisma.FantasyMatchupCreateManyTeamARefInput | Prisma.FantasyMatchupCreateManyTeamARefInput[];
    skipDuplicates?: boolean;
};
export type FantasyMatchupCreateWithoutTeamBRefInput = {
    matchupId?: string;
    week?: number | null;
    teamAWins?: number | null;
    teamBWins?: number | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutMatchupsInput;
    teamARef?: Prisma.FantasyTeamCreateNestedOneWithoutMatchupsAInput;
};
export type FantasyMatchupUncheckedCreateWithoutTeamBRefInput = {
    matchupId?: string;
    leagueId?: string | null;
    week?: number | null;
    teamA?: string | null;
    teamAWins?: number | null;
    teamBWins?: number | null;
};
export type FantasyMatchupCreateOrConnectWithoutTeamBRefInput = {
    where: Prisma.FantasyMatchupWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyMatchupCreateWithoutTeamBRefInput, Prisma.FantasyMatchupUncheckedCreateWithoutTeamBRefInput>;
};
export type FantasyMatchupCreateManyTeamBRefInputEnvelope = {
    data: Prisma.FantasyMatchupCreateManyTeamBRefInput | Prisma.FantasyMatchupCreateManyTeamBRefInput[];
    skipDuplicates?: boolean;
};
export type FantasyMatchupUpsertWithWhereUniqueWithoutTeamARefInput = {
    where: Prisma.FantasyMatchupWhereUniqueInput;
    update: Prisma.XOR<Prisma.FantasyMatchupUpdateWithoutTeamARefInput, Prisma.FantasyMatchupUncheckedUpdateWithoutTeamARefInput>;
    create: Prisma.XOR<Prisma.FantasyMatchupCreateWithoutTeamARefInput, Prisma.FantasyMatchupUncheckedCreateWithoutTeamARefInput>;
};
export type FantasyMatchupUpdateWithWhereUniqueWithoutTeamARefInput = {
    where: Prisma.FantasyMatchupWhereUniqueInput;
    data: Prisma.XOR<Prisma.FantasyMatchupUpdateWithoutTeamARefInput, Prisma.FantasyMatchupUncheckedUpdateWithoutTeamARefInput>;
};
export type FantasyMatchupUpdateManyWithWhereWithoutTeamARefInput = {
    where: Prisma.FantasyMatchupScalarWhereInput;
    data: Prisma.XOR<Prisma.FantasyMatchupUpdateManyMutationInput, Prisma.FantasyMatchupUncheckedUpdateManyWithoutTeamARefInput>;
};
export type FantasyMatchupUpsertWithWhereUniqueWithoutTeamBRefInput = {
    where: Prisma.FantasyMatchupWhereUniqueInput;
    update: Prisma.XOR<Prisma.FantasyMatchupUpdateWithoutTeamBRefInput, Prisma.FantasyMatchupUncheckedUpdateWithoutTeamBRefInput>;
    create: Prisma.XOR<Prisma.FantasyMatchupCreateWithoutTeamBRefInput, Prisma.FantasyMatchupUncheckedCreateWithoutTeamBRefInput>;
};
export type FantasyMatchupUpdateWithWhereUniqueWithoutTeamBRefInput = {
    where: Prisma.FantasyMatchupWhereUniqueInput;
    data: Prisma.XOR<Prisma.FantasyMatchupUpdateWithoutTeamBRefInput, Prisma.FantasyMatchupUncheckedUpdateWithoutTeamBRefInput>;
};
export type FantasyMatchupUpdateManyWithWhereWithoutTeamBRefInput = {
    where: Prisma.FantasyMatchupScalarWhereInput;
    data: Prisma.XOR<Prisma.FantasyMatchupUpdateManyMutationInput, Prisma.FantasyMatchupUncheckedUpdateManyWithoutTeamBRefInput>;
};
export type FantasyMatchupCreateManyLeagueInput = {
    matchupId?: string;
    week?: number | null;
    teamA?: string | null;
    teamB?: string | null;
    teamAWins?: number | null;
    teamBWins?: number | null;
};
export type FantasyMatchupUpdateWithoutLeagueInput = {
    matchupId?: Prisma.StringFieldUpdateOperationsInput | string;
    week?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamAWins?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamBWins?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamARef?: Prisma.FantasyTeamUpdateOneWithoutMatchupsANestedInput;
    teamBRef?: Prisma.FantasyTeamUpdateOneWithoutMatchupsBNestedInput;
};
export type FantasyMatchupUncheckedUpdateWithoutLeagueInput = {
    matchupId?: Prisma.StringFieldUpdateOperationsInput | string;
    week?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamA?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamB?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamAWins?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamBWins?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type FantasyMatchupUncheckedUpdateManyWithoutLeagueInput = {
    matchupId?: Prisma.StringFieldUpdateOperationsInput | string;
    week?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamA?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamB?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamAWins?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamBWins?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type FantasyMatchupCreateManyTeamARefInput = {
    matchupId?: string;
    leagueId?: string | null;
    week?: number | null;
    teamB?: string | null;
    teamAWins?: number | null;
    teamBWins?: number | null;
};
export type FantasyMatchupCreateManyTeamBRefInput = {
    matchupId?: string;
    leagueId?: string | null;
    week?: number | null;
    teamA?: string | null;
    teamAWins?: number | null;
    teamBWins?: number | null;
};
export type FantasyMatchupUpdateWithoutTeamARefInput = {
    matchupId?: Prisma.StringFieldUpdateOperationsInput | string;
    week?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamAWins?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamBWins?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutMatchupsNestedInput;
    teamBRef?: Prisma.FantasyTeamUpdateOneWithoutMatchupsBNestedInput;
};
export type FantasyMatchupUncheckedUpdateWithoutTeamARefInput = {
    matchupId?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    week?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamB?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamAWins?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamBWins?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type FantasyMatchupUncheckedUpdateManyWithoutTeamARefInput = {
    matchupId?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    week?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamB?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamAWins?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamBWins?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type FantasyMatchupUpdateWithoutTeamBRefInput = {
    matchupId?: Prisma.StringFieldUpdateOperationsInput | string;
    week?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamAWins?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamBWins?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutMatchupsNestedInput;
    teamARef?: Prisma.FantasyTeamUpdateOneWithoutMatchupsANestedInput;
};
export type FantasyMatchupUncheckedUpdateWithoutTeamBRefInput = {
    matchupId?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    week?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamA?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamAWins?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamBWins?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type FantasyMatchupUncheckedUpdateManyWithoutTeamBRefInput = {
    matchupId?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    week?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamA?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamAWins?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    teamBWins?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type FantasyMatchupSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    matchupId?: boolean;
    leagueId?: boolean;
    week?: boolean;
    teamA?: boolean;
    teamB?: boolean;
    teamAWins?: boolean;
    teamBWins?: boolean;
    league?: boolean | Prisma.FantasyMatchup$leagueArgs<ExtArgs>;
    teamARef?: boolean | Prisma.FantasyMatchup$teamARefArgs<ExtArgs>;
    teamBRef?: boolean | Prisma.FantasyMatchup$teamBRefArgs<ExtArgs>;
}, ExtArgs["result"]["fantasyMatchup"]>;
export type FantasyMatchupSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    matchupId?: boolean;
    leagueId?: boolean;
    week?: boolean;
    teamA?: boolean;
    teamB?: boolean;
    teamAWins?: boolean;
    teamBWins?: boolean;
    league?: boolean | Prisma.FantasyMatchup$leagueArgs<ExtArgs>;
    teamARef?: boolean | Prisma.FantasyMatchup$teamARefArgs<ExtArgs>;
    teamBRef?: boolean | Prisma.FantasyMatchup$teamBRefArgs<ExtArgs>;
}, ExtArgs["result"]["fantasyMatchup"]>;
export type FantasyMatchupSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    matchupId?: boolean;
    leagueId?: boolean;
    week?: boolean;
    teamA?: boolean;
    teamB?: boolean;
    teamAWins?: boolean;
    teamBWins?: boolean;
    league?: boolean | Prisma.FantasyMatchup$leagueArgs<ExtArgs>;
    teamARef?: boolean | Prisma.FantasyMatchup$teamARefArgs<ExtArgs>;
    teamBRef?: boolean | Prisma.FantasyMatchup$teamBRefArgs<ExtArgs>;
}, ExtArgs["result"]["fantasyMatchup"]>;
export type FantasyMatchupSelectScalar = {
    matchupId?: boolean;
    leagueId?: boolean;
    week?: boolean;
    teamA?: boolean;
    teamB?: boolean;
    teamAWins?: boolean;
    teamBWins?: boolean;
};
export type FantasyMatchupOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"matchupId" | "leagueId" | "week" | "teamA" | "teamB" | "teamAWins" | "teamBWins", ExtArgs["result"]["fantasyMatchup"]>;
export type FantasyMatchupInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    league?: boolean | Prisma.FantasyMatchup$leagueArgs<ExtArgs>;
    teamARef?: boolean | Prisma.FantasyMatchup$teamARefArgs<ExtArgs>;
    teamBRef?: boolean | Prisma.FantasyMatchup$teamBRefArgs<ExtArgs>;
};
export type FantasyMatchupIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    league?: boolean | Prisma.FantasyMatchup$leagueArgs<ExtArgs>;
    teamARef?: boolean | Prisma.FantasyMatchup$teamARefArgs<ExtArgs>;
    teamBRef?: boolean | Prisma.FantasyMatchup$teamBRefArgs<ExtArgs>;
};
export type FantasyMatchupIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    league?: boolean | Prisma.FantasyMatchup$leagueArgs<ExtArgs>;
    teamARef?: boolean | Prisma.FantasyMatchup$teamARefArgs<ExtArgs>;
    teamBRef?: boolean | Prisma.FantasyMatchup$teamBRefArgs<ExtArgs>;
};
export type $FantasyMatchupPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "FantasyMatchup";
    objects: {
        league: Prisma.$FantasyLeaguePayload<ExtArgs> | null;
        teamARef: Prisma.$FantasyTeamPayload<ExtArgs> | null;
        teamBRef: Prisma.$FantasyTeamPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        matchupId: string;
        leagueId: string | null;
        week: number | null;
        teamA: string | null;
        teamB: string | null;
        teamAWins: number | null;
        teamBWins: number | null;
    }, ExtArgs["result"]["fantasyMatchup"]>;
    composites: {};
};
export type FantasyMatchupGetPayload<S extends boolean | null | undefined | FantasyMatchupDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$FantasyMatchupPayload, S>;
export type FantasyMatchupCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<FantasyMatchupFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: FantasyMatchupCountAggregateInputType | true;
};
export interface FantasyMatchupDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['FantasyMatchup'];
        meta: {
            name: 'FantasyMatchup';
        };
    };
    findUnique<T extends FantasyMatchupFindUniqueArgs>(args: Prisma.SelectSubset<T, FantasyMatchupFindUniqueArgs<ExtArgs>>): Prisma.Prisma__FantasyMatchupClient<runtime.Types.Result.GetResult<Prisma.$FantasyMatchupPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends FantasyMatchupFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, FantasyMatchupFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__FantasyMatchupClient<runtime.Types.Result.GetResult<Prisma.$FantasyMatchupPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends FantasyMatchupFindFirstArgs>(args?: Prisma.SelectSubset<T, FantasyMatchupFindFirstArgs<ExtArgs>>): Prisma.Prisma__FantasyMatchupClient<runtime.Types.Result.GetResult<Prisma.$FantasyMatchupPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends FantasyMatchupFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, FantasyMatchupFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__FantasyMatchupClient<runtime.Types.Result.GetResult<Prisma.$FantasyMatchupPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends FantasyMatchupFindManyArgs>(args?: Prisma.SelectSubset<T, FantasyMatchupFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyMatchupPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends FantasyMatchupCreateArgs>(args: Prisma.SelectSubset<T, FantasyMatchupCreateArgs<ExtArgs>>): Prisma.Prisma__FantasyMatchupClient<runtime.Types.Result.GetResult<Prisma.$FantasyMatchupPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends FantasyMatchupCreateManyArgs>(args?: Prisma.SelectSubset<T, FantasyMatchupCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends FantasyMatchupCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, FantasyMatchupCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyMatchupPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends FantasyMatchupDeleteArgs>(args: Prisma.SelectSubset<T, FantasyMatchupDeleteArgs<ExtArgs>>): Prisma.Prisma__FantasyMatchupClient<runtime.Types.Result.GetResult<Prisma.$FantasyMatchupPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends FantasyMatchupUpdateArgs>(args: Prisma.SelectSubset<T, FantasyMatchupUpdateArgs<ExtArgs>>): Prisma.Prisma__FantasyMatchupClient<runtime.Types.Result.GetResult<Prisma.$FantasyMatchupPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends FantasyMatchupDeleteManyArgs>(args?: Prisma.SelectSubset<T, FantasyMatchupDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends FantasyMatchupUpdateManyArgs>(args: Prisma.SelectSubset<T, FantasyMatchupUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends FantasyMatchupUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, FantasyMatchupUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyMatchupPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends FantasyMatchupUpsertArgs>(args: Prisma.SelectSubset<T, FantasyMatchupUpsertArgs<ExtArgs>>): Prisma.Prisma__FantasyMatchupClient<runtime.Types.Result.GetResult<Prisma.$FantasyMatchupPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends FantasyMatchupCountArgs>(args?: Prisma.Subset<T, FantasyMatchupCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], FantasyMatchupCountAggregateOutputType> : number>;
    aggregate<T extends FantasyMatchupAggregateArgs>(args: Prisma.Subset<T, FantasyMatchupAggregateArgs>): Prisma.PrismaPromise<GetFantasyMatchupAggregateType<T>>;
    groupBy<T extends FantasyMatchupGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: FantasyMatchupGroupByArgs['orderBy'];
    } : {
        orderBy?: FantasyMatchupGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, FantasyMatchupGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFantasyMatchupGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: FantasyMatchupFieldRefs;
}
export interface Prisma__FantasyMatchupClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    league<T extends Prisma.FantasyMatchup$leagueArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyMatchup$leagueArgs<ExtArgs>>): Prisma.Prisma__FantasyLeagueClient<runtime.Types.Result.GetResult<Prisma.$FantasyLeaguePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    teamARef<T extends Prisma.FantasyMatchup$teamARefArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyMatchup$teamARefArgs<ExtArgs>>): Prisma.Prisma__FantasyTeamClient<runtime.Types.Result.GetResult<Prisma.$FantasyTeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    teamBRef<T extends Prisma.FantasyMatchup$teamBRefArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyMatchup$teamBRefArgs<ExtArgs>>): Prisma.Prisma__FantasyTeamClient<runtime.Types.Result.GetResult<Prisma.$FantasyTeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface FantasyMatchupFieldRefs {
    readonly matchupId: Prisma.FieldRef<"FantasyMatchup", 'String'>;
    readonly leagueId: Prisma.FieldRef<"FantasyMatchup", 'String'>;
    readonly week: Prisma.FieldRef<"FantasyMatchup", 'Int'>;
    readonly teamA: Prisma.FieldRef<"FantasyMatchup", 'String'>;
    readonly teamB: Prisma.FieldRef<"FantasyMatchup", 'String'>;
    readonly teamAWins: Prisma.FieldRef<"FantasyMatchup", 'Int'>;
    readonly teamBWins: Prisma.FieldRef<"FantasyMatchup", 'Int'>;
}
export type FantasyMatchupFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyMatchupSelect<ExtArgs> | null;
    omit?: Prisma.FantasyMatchupOmit<ExtArgs> | null;
    include?: Prisma.FantasyMatchupInclude<ExtArgs> | null;
    where: Prisma.FantasyMatchupWhereUniqueInput;
};
export type FantasyMatchupFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyMatchupSelect<ExtArgs> | null;
    omit?: Prisma.FantasyMatchupOmit<ExtArgs> | null;
    include?: Prisma.FantasyMatchupInclude<ExtArgs> | null;
    where: Prisma.FantasyMatchupWhereUniqueInput;
};
export type FantasyMatchupFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FantasyMatchupFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FantasyMatchupFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FantasyMatchupCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyMatchupSelect<ExtArgs> | null;
    omit?: Prisma.FantasyMatchupOmit<ExtArgs> | null;
    include?: Prisma.FantasyMatchupInclude<ExtArgs> | null;
    data?: Prisma.XOR<Prisma.FantasyMatchupCreateInput, Prisma.FantasyMatchupUncheckedCreateInput>;
};
export type FantasyMatchupCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.FantasyMatchupCreateManyInput | Prisma.FantasyMatchupCreateManyInput[];
    skipDuplicates?: boolean;
};
export type FantasyMatchupCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyMatchupSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FantasyMatchupOmit<ExtArgs> | null;
    data: Prisma.FantasyMatchupCreateManyInput | Prisma.FantasyMatchupCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.FantasyMatchupIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type FantasyMatchupUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyMatchupSelect<ExtArgs> | null;
    omit?: Prisma.FantasyMatchupOmit<ExtArgs> | null;
    include?: Prisma.FantasyMatchupInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FantasyMatchupUpdateInput, Prisma.FantasyMatchupUncheckedUpdateInput>;
    where: Prisma.FantasyMatchupWhereUniqueInput;
};
export type FantasyMatchupUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.FantasyMatchupUpdateManyMutationInput, Prisma.FantasyMatchupUncheckedUpdateManyInput>;
    where?: Prisma.FantasyMatchupWhereInput;
    limit?: number;
};
export type FantasyMatchupUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyMatchupSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FantasyMatchupOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FantasyMatchupUpdateManyMutationInput, Prisma.FantasyMatchupUncheckedUpdateManyInput>;
    where?: Prisma.FantasyMatchupWhereInput;
    limit?: number;
    include?: Prisma.FantasyMatchupIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type FantasyMatchupUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyMatchupSelect<ExtArgs> | null;
    omit?: Prisma.FantasyMatchupOmit<ExtArgs> | null;
    include?: Prisma.FantasyMatchupInclude<ExtArgs> | null;
    where: Prisma.FantasyMatchupWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyMatchupCreateInput, Prisma.FantasyMatchupUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.FantasyMatchupUpdateInput, Prisma.FantasyMatchupUncheckedUpdateInput>;
};
export type FantasyMatchupDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyMatchupSelect<ExtArgs> | null;
    omit?: Prisma.FantasyMatchupOmit<ExtArgs> | null;
    include?: Prisma.FantasyMatchupInclude<ExtArgs> | null;
    where: Prisma.FantasyMatchupWhereUniqueInput;
};
export type FantasyMatchupDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyMatchupWhereInput;
    limit?: number;
};
export type FantasyMatchup$leagueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyLeagueSelect<ExtArgs> | null;
    omit?: Prisma.FantasyLeagueOmit<ExtArgs> | null;
    include?: Prisma.FantasyLeagueInclude<ExtArgs> | null;
    where?: Prisma.FantasyLeagueWhereInput;
};
export type FantasyMatchup$teamARefArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTeamSelect<ExtArgs> | null;
    omit?: Prisma.FantasyTeamOmit<ExtArgs> | null;
    include?: Prisma.FantasyTeamInclude<ExtArgs> | null;
    where?: Prisma.FantasyTeamWhereInput;
};
export type FantasyMatchup$teamBRefArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTeamSelect<ExtArgs> | null;
    omit?: Prisma.FantasyTeamOmit<ExtArgs> | null;
    include?: Prisma.FantasyTeamInclude<ExtArgs> | null;
    where?: Prisma.FantasyTeamWhereInput;
};
export type FantasyMatchupDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyMatchupSelect<ExtArgs> | null;
    omit?: Prisma.FantasyMatchupOmit<ExtArgs> | null;
    include?: Prisma.FantasyMatchupInclude<ExtArgs> | null;
};
export {};
