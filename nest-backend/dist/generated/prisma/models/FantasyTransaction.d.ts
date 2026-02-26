import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type FantasyTransactionModel = runtime.Types.Result.DefaultSelection<Prisma.$FantasyTransactionPayload>;
export type AggregateFantasyTransaction = {
    _count: FantasyTransactionCountAggregateOutputType | null;
    _avg: FantasyTransactionAvgAggregateOutputType | null;
    _sum: FantasyTransactionSumAggregateOutputType | null;
    _min: FantasyTransactionMinAggregateOutputType | null;
    _max: FantasyTransactionMaxAggregateOutputType | null;
};
export type FantasyTransactionAvgAggregateOutputType = {
    playerId: number | null;
};
export type FantasyTransactionSumAggregateOutputType = {
    playerId: number | null;
};
export type FantasyTransactionMinAggregateOutputType = {
    transactionId: string | null;
    leagueId: string | null;
    teamId: string | null;
    playerId: number | null;
    transactionType: string | null;
    transactionDate: Date | null;
};
export type FantasyTransactionMaxAggregateOutputType = {
    transactionId: string | null;
    leagueId: string | null;
    teamId: string | null;
    playerId: number | null;
    transactionType: string | null;
    transactionDate: Date | null;
};
export type FantasyTransactionCountAggregateOutputType = {
    transactionId: number;
    leagueId: number;
    teamId: number;
    playerId: number;
    transactionType: number;
    transactionDate: number;
    _all: number;
};
export type FantasyTransactionAvgAggregateInputType = {
    playerId?: true;
};
export type FantasyTransactionSumAggregateInputType = {
    playerId?: true;
};
export type FantasyTransactionMinAggregateInputType = {
    transactionId?: true;
    leagueId?: true;
    teamId?: true;
    playerId?: true;
    transactionType?: true;
    transactionDate?: true;
};
export type FantasyTransactionMaxAggregateInputType = {
    transactionId?: true;
    leagueId?: true;
    teamId?: true;
    playerId?: true;
    transactionType?: true;
    transactionDate?: true;
};
export type FantasyTransactionCountAggregateInputType = {
    transactionId?: true;
    leagueId?: true;
    teamId?: true;
    playerId?: true;
    transactionType?: true;
    transactionDate?: true;
    _all?: true;
};
export type FantasyTransactionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyTransactionWhereInput;
    orderBy?: Prisma.FantasyTransactionOrderByWithRelationInput | Prisma.FantasyTransactionOrderByWithRelationInput[];
    cursor?: Prisma.FantasyTransactionWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | FantasyTransactionCountAggregateInputType;
    _avg?: FantasyTransactionAvgAggregateInputType;
    _sum?: FantasyTransactionSumAggregateInputType;
    _min?: FantasyTransactionMinAggregateInputType;
    _max?: FantasyTransactionMaxAggregateInputType;
};
export type GetFantasyTransactionAggregateType<T extends FantasyTransactionAggregateArgs> = {
    [P in keyof T & keyof AggregateFantasyTransaction]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateFantasyTransaction[P]> : Prisma.GetScalarType<T[P], AggregateFantasyTransaction[P]>;
};
export type FantasyTransactionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyTransactionWhereInput;
    orderBy?: Prisma.FantasyTransactionOrderByWithAggregationInput | Prisma.FantasyTransactionOrderByWithAggregationInput[];
    by: Prisma.FantasyTransactionScalarFieldEnum[] | Prisma.FantasyTransactionScalarFieldEnum;
    having?: Prisma.FantasyTransactionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: FantasyTransactionCountAggregateInputType | true;
    _avg?: FantasyTransactionAvgAggregateInputType;
    _sum?: FantasyTransactionSumAggregateInputType;
    _min?: FantasyTransactionMinAggregateInputType;
    _max?: FantasyTransactionMaxAggregateInputType;
};
export type FantasyTransactionGroupByOutputType = {
    transactionId: string;
    leagueId: string | null;
    teamId: string | null;
    playerId: number | null;
    transactionType: string | null;
    transactionDate: Date | null;
    _count: FantasyTransactionCountAggregateOutputType | null;
    _avg: FantasyTransactionAvgAggregateOutputType | null;
    _sum: FantasyTransactionSumAggregateOutputType | null;
    _min: FantasyTransactionMinAggregateOutputType | null;
    _max: FantasyTransactionMaxAggregateOutputType | null;
};
type GetFantasyTransactionGroupByPayload<T extends FantasyTransactionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<FantasyTransactionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof FantasyTransactionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], FantasyTransactionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], FantasyTransactionGroupByOutputType[P]>;
}>>;
export type FantasyTransactionWhereInput = {
    AND?: Prisma.FantasyTransactionWhereInput | Prisma.FantasyTransactionWhereInput[];
    OR?: Prisma.FantasyTransactionWhereInput[];
    NOT?: Prisma.FantasyTransactionWhereInput | Prisma.FantasyTransactionWhereInput[];
    transactionId?: Prisma.UuidFilter<"FantasyTransaction"> | string;
    leagueId?: Prisma.UuidNullableFilter<"FantasyTransaction"> | string | null;
    teamId?: Prisma.UuidNullableFilter<"FantasyTransaction"> | string | null;
    playerId?: Prisma.IntNullableFilter<"FantasyTransaction"> | number | null;
    transactionType?: Prisma.StringNullableFilter<"FantasyTransaction"> | string | null;
    transactionDate?: Prisma.DateTimeNullableFilter<"FantasyTransaction"> | Date | string | null;
    league?: Prisma.XOR<Prisma.FantasyLeagueNullableScalarRelationFilter, Prisma.FantasyLeagueWhereInput> | null;
    team?: Prisma.XOR<Prisma.FantasyTeamNullableScalarRelationFilter, Prisma.FantasyTeamWhereInput> | null;
    player?: Prisma.XOR<Prisma.MlbPlayerNullableScalarRelationFilter, Prisma.MlbPlayerWhereInput> | null;
};
export type FantasyTransactionOrderByWithRelationInput = {
    transactionId?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrderInput | Prisma.SortOrder;
    teamId?: Prisma.SortOrderInput | Prisma.SortOrder;
    playerId?: Prisma.SortOrderInput | Prisma.SortOrder;
    transactionType?: Prisma.SortOrderInput | Prisma.SortOrder;
    transactionDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    league?: Prisma.FantasyLeagueOrderByWithRelationInput;
    team?: Prisma.FantasyTeamOrderByWithRelationInput;
    player?: Prisma.MlbPlayerOrderByWithRelationInput;
};
export type FantasyTransactionWhereUniqueInput = Prisma.AtLeast<{
    transactionId?: string;
    AND?: Prisma.FantasyTransactionWhereInput | Prisma.FantasyTransactionWhereInput[];
    OR?: Prisma.FantasyTransactionWhereInput[];
    NOT?: Prisma.FantasyTransactionWhereInput | Prisma.FantasyTransactionWhereInput[];
    leagueId?: Prisma.UuidNullableFilter<"FantasyTransaction"> | string | null;
    teamId?: Prisma.UuidNullableFilter<"FantasyTransaction"> | string | null;
    playerId?: Prisma.IntNullableFilter<"FantasyTransaction"> | number | null;
    transactionType?: Prisma.StringNullableFilter<"FantasyTransaction"> | string | null;
    transactionDate?: Prisma.DateTimeNullableFilter<"FantasyTransaction"> | Date | string | null;
    league?: Prisma.XOR<Prisma.FantasyLeagueNullableScalarRelationFilter, Prisma.FantasyLeagueWhereInput> | null;
    team?: Prisma.XOR<Prisma.FantasyTeamNullableScalarRelationFilter, Prisma.FantasyTeamWhereInput> | null;
    player?: Prisma.XOR<Prisma.MlbPlayerNullableScalarRelationFilter, Prisma.MlbPlayerWhereInput> | null;
}, "transactionId">;
export type FantasyTransactionOrderByWithAggregationInput = {
    transactionId?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrderInput | Prisma.SortOrder;
    teamId?: Prisma.SortOrderInput | Prisma.SortOrder;
    playerId?: Prisma.SortOrderInput | Prisma.SortOrder;
    transactionType?: Prisma.SortOrderInput | Prisma.SortOrder;
    transactionDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.FantasyTransactionCountOrderByAggregateInput;
    _avg?: Prisma.FantasyTransactionAvgOrderByAggregateInput;
    _max?: Prisma.FantasyTransactionMaxOrderByAggregateInput;
    _min?: Prisma.FantasyTransactionMinOrderByAggregateInput;
    _sum?: Prisma.FantasyTransactionSumOrderByAggregateInput;
};
export type FantasyTransactionScalarWhereWithAggregatesInput = {
    AND?: Prisma.FantasyTransactionScalarWhereWithAggregatesInput | Prisma.FantasyTransactionScalarWhereWithAggregatesInput[];
    OR?: Prisma.FantasyTransactionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.FantasyTransactionScalarWhereWithAggregatesInput | Prisma.FantasyTransactionScalarWhereWithAggregatesInput[];
    transactionId?: Prisma.UuidWithAggregatesFilter<"FantasyTransaction"> | string;
    leagueId?: Prisma.UuidNullableWithAggregatesFilter<"FantasyTransaction"> | string | null;
    teamId?: Prisma.UuidNullableWithAggregatesFilter<"FantasyTransaction"> | string | null;
    playerId?: Prisma.IntNullableWithAggregatesFilter<"FantasyTransaction"> | number | null;
    transactionType?: Prisma.StringNullableWithAggregatesFilter<"FantasyTransaction"> | string | null;
    transactionDate?: Prisma.DateTimeNullableWithAggregatesFilter<"FantasyTransaction"> | Date | string | null;
};
export type FantasyTransactionCreateInput = {
    transactionId?: string;
    transactionType?: string | null;
    transactionDate?: Date | string | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutTransactionsInput;
    team?: Prisma.FantasyTeamCreateNestedOneWithoutTransactionsInput;
    player?: Prisma.MlbPlayerCreateNestedOneWithoutTransactionsInput;
};
export type FantasyTransactionUncheckedCreateInput = {
    transactionId?: string;
    leagueId?: string | null;
    teamId?: string | null;
    playerId?: number | null;
    transactionType?: string | null;
    transactionDate?: Date | string | null;
};
export type FantasyTransactionUpdateInput = {
    transactionId?: Prisma.StringFieldUpdateOperationsInput | string;
    transactionType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    transactionDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutTransactionsNestedInput;
    team?: Prisma.FantasyTeamUpdateOneWithoutTransactionsNestedInput;
    player?: Prisma.MlbPlayerUpdateOneWithoutTransactionsNestedInput;
};
export type FantasyTransactionUncheckedUpdateInput = {
    transactionId?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    playerId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    transactionType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    transactionDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type FantasyTransactionCreateManyInput = {
    transactionId?: string;
    leagueId?: string | null;
    teamId?: string | null;
    playerId?: number | null;
    transactionType?: string | null;
    transactionDate?: Date | string | null;
};
export type FantasyTransactionUpdateManyMutationInput = {
    transactionId?: Prisma.StringFieldUpdateOperationsInput | string;
    transactionType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    transactionDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type FantasyTransactionUncheckedUpdateManyInput = {
    transactionId?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    playerId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    transactionType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    transactionDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type FantasyTransactionListRelationFilter = {
    every?: Prisma.FantasyTransactionWhereInput;
    some?: Prisma.FantasyTransactionWhereInput;
    none?: Prisma.FantasyTransactionWhereInput;
};
export type FantasyTransactionOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type FantasyTransactionCountOrderByAggregateInput = {
    transactionId?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrder;
    teamId?: Prisma.SortOrder;
    playerId?: Prisma.SortOrder;
    transactionType?: Prisma.SortOrder;
    transactionDate?: Prisma.SortOrder;
};
export type FantasyTransactionAvgOrderByAggregateInput = {
    playerId?: Prisma.SortOrder;
};
export type FantasyTransactionMaxOrderByAggregateInput = {
    transactionId?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrder;
    teamId?: Prisma.SortOrder;
    playerId?: Prisma.SortOrder;
    transactionType?: Prisma.SortOrder;
    transactionDate?: Prisma.SortOrder;
};
export type FantasyTransactionMinOrderByAggregateInput = {
    transactionId?: Prisma.SortOrder;
    leagueId?: Prisma.SortOrder;
    teamId?: Prisma.SortOrder;
    playerId?: Prisma.SortOrder;
    transactionType?: Prisma.SortOrder;
    transactionDate?: Prisma.SortOrder;
};
export type FantasyTransactionSumOrderByAggregateInput = {
    playerId?: Prisma.SortOrder;
};
export type FantasyTransactionCreateNestedManyWithoutPlayerInput = {
    create?: Prisma.XOR<Prisma.FantasyTransactionCreateWithoutPlayerInput, Prisma.FantasyTransactionUncheckedCreateWithoutPlayerInput> | Prisma.FantasyTransactionCreateWithoutPlayerInput[] | Prisma.FantasyTransactionUncheckedCreateWithoutPlayerInput[];
    connectOrCreate?: Prisma.FantasyTransactionCreateOrConnectWithoutPlayerInput | Prisma.FantasyTransactionCreateOrConnectWithoutPlayerInput[];
    createMany?: Prisma.FantasyTransactionCreateManyPlayerInputEnvelope;
    connect?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
};
export type FantasyTransactionUncheckedCreateNestedManyWithoutPlayerInput = {
    create?: Prisma.XOR<Prisma.FantasyTransactionCreateWithoutPlayerInput, Prisma.FantasyTransactionUncheckedCreateWithoutPlayerInput> | Prisma.FantasyTransactionCreateWithoutPlayerInput[] | Prisma.FantasyTransactionUncheckedCreateWithoutPlayerInput[];
    connectOrCreate?: Prisma.FantasyTransactionCreateOrConnectWithoutPlayerInput | Prisma.FantasyTransactionCreateOrConnectWithoutPlayerInput[];
    createMany?: Prisma.FantasyTransactionCreateManyPlayerInputEnvelope;
    connect?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
};
export type FantasyTransactionUpdateManyWithoutPlayerNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyTransactionCreateWithoutPlayerInput, Prisma.FantasyTransactionUncheckedCreateWithoutPlayerInput> | Prisma.FantasyTransactionCreateWithoutPlayerInput[] | Prisma.FantasyTransactionUncheckedCreateWithoutPlayerInput[];
    connectOrCreate?: Prisma.FantasyTransactionCreateOrConnectWithoutPlayerInput | Prisma.FantasyTransactionCreateOrConnectWithoutPlayerInput[];
    upsert?: Prisma.FantasyTransactionUpsertWithWhereUniqueWithoutPlayerInput | Prisma.FantasyTransactionUpsertWithWhereUniqueWithoutPlayerInput[];
    createMany?: Prisma.FantasyTransactionCreateManyPlayerInputEnvelope;
    set?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
    disconnect?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
    delete?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
    connect?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
    update?: Prisma.FantasyTransactionUpdateWithWhereUniqueWithoutPlayerInput | Prisma.FantasyTransactionUpdateWithWhereUniqueWithoutPlayerInput[];
    updateMany?: Prisma.FantasyTransactionUpdateManyWithWhereWithoutPlayerInput | Prisma.FantasyTransactionUpdateManyWithWhereWithoutPlayerInput[];
    deleteMany?: Prisma.FantasyTransactionScalarWhereInput | Prisma.FantasyTransactionScalarWhereInput[];
};
export type FantasyTransactionUncheckedUpdateManyWithoutPlayerNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyTransactionCreateWithoutPlayerInput, Prisma.FantasyTransactionUncheckedCreateWithoutPlayerInput> | Prisma.FantasyTransactionCreateWithoutPlayerInput[] | Prisma.FantasyTransactionUncheckedCreateWithoutPlayerInput[];
    connectOrCreate?: Prisma.FantasyTransactionCreateOrConnectWithoutPlayerInput | Prisma.FantasyTransactionCreateOrConnectWithoutPlayerInput[];
    upsert?: Prisma.FantasyTransactionUpsertWithWhereUniqueWithoutPlayerInput | Prisma.FantasyTransactionUpsertWithWhereUniqueWithoutPlayerInput[];
    createMany?: Prisma.FantasyTransactionCreateManyPlayerInputEnvelope;
    set?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
    disconnect?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
    delete?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
    connect?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
    update?: Prisma.FantasyTransactionUpdateWithWhereUniqueWithoutPlayerInput | Prisma.FantasyTransactionUpdateWithWhereUniqueWithoutPlayerInput[];
    updateMany?: Prisma.FantasyTransactionUpdateManyWithWhereWithoutPlayerInput | Prisma.FantasyTransactionUpdateManyWithWhereWithoutPlayerInput[];
    deleteMany?: Prisma.FantasyTransactionScalarWhereInput | Prisma.FantasyTransactionScalarWhereInput[];
};
export type FantasyTransactionCreateNestedManyWithoutLeagueInput = {
    create?: Prisma.XOR<Prisma.FantasyTransactionCreateWithoutLeagueInput, Prisma.FantasyTransactionUncheckedCreateWithoutLeagueInput> | Prisma.FantasyTransactionCreateWithoutLeagueInput[] | Prisma.FantasyTransactionUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.FantasyTransactionCreateOrConnectWithoutLeagueInput | Prisma.FantasyTransactionCreateOrConnectWithoutLeagueInput[];
    createMany?: Prisma.FantasyTransactionCreateManyLeagueInputEnvelope;
    connect?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
};
export type FantasyTransactionUncheckedCreateNestedManyWithoutLeagueInput = {
    create?: Prisma.XOR<Prisma.FantasyTransactionCreateWithoutLeagueInput, Prisma.FantasyTransactionUncheckedCreateWithoutLeagueInput> | Prisma.FantasyTransactionCreateWithoutLeagueInput[] | Prisma.FantasyTransactionUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.FantasyTransactionCreateOrConnectWithoutLeagueInput | Prisma.FantasyTransactionCreateOrConnectWithoutLeagueInput[];
    createMany?: Prisma.FantasyTransactionCreateManyLeagueInputEnvelope;
    connect?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
};
export type FantasyTransactionUpdateManyWithoutLeagueNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyTransactionCreateWithoutLeagueInput, Prisma.FantasyTransactionUncheckedCreateWithoutLeagueInput> | Prisma.FantasyTransactionCreateWithoutLeagueInput[] | Prisma.FantasyTransactionUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.FantasyTransactionCreateOrConnectWithoutLeagueInput | Prisma.FantasyTransactionCreateOrConnectWithoutLeagueInput[];
    upsert?: Prisma.FantasyTransactionUpsertWithWhereUniqueWithoutLeagueInput | Prisma.FantasyTransactionUpsertWithWhereUniqueWithoutLeagueInput[];
    createMany?: Prisma.FantasyTransactionCreateManyLeagueInputEnvelope;
    set?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
    disconnect?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
    delete?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
    connect?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
    update?: Prisma.FantasyTransactionUpdateWithWhereUniqueWithoutLeagueInput | Prisma.FantasyTransactionUpdateWithWhereUniqueWithoutLeagueInput[];
    updateMany?: Prisma.FantasyTransactionUpdateManyWithWhereWithoutLeagueInput | Prisma.FantasyTransactionUpdateManyWithWhereWithoutLeagueInput[];
    deleteMany?: Prisma.FantasyTransactionScalarWhereInput | Prisma.FantasyTransactionScalarWhereInput[];
};
export type FantasyTransactionUncheckedUpdateManyWithoutLeagueNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyTransactionCreateWithoutLeagueInput, Prisma.FantasyTransactionUncheckedCreateWithoutLeagueInput> | Prisma.FantasyTransactionCreateWithoutLeagueInput[] | Prisma.FantasyTransactionUncheckedCreateWithoutLeagueInput[];
    connectOrCreate?: Prisma.FantasyTransactionCreateOrConnectWithoutLeagueInput | Prisma.FantasyTransactionCreateOrConnectWithoutLeagueInput[];
    upsert?: Prisma.FantasyTransactionUpsertWithWhereUniqueWithoutLeagueInput | Prisma.FantasyTransactionUpsertWithWhereUniqueWithoutLeagueInput[];
    createMany?: Prisma.FantasyTransactionCreateManyLeagueInputEnvelope;
    set?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
    disconnect?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
    delete?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
    connect?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
    update?: Prisma.FantasyTransactionUpdateWithWhereUniqueWithoutLeagueInput | Prisma.FantasyTransactionUpdateWithWhereUniqueWithoutLeagueInput[];
    updateMany?: Prisma.FantasyTransactionUpdateManyWithWhereWithoutLeagueInput | Prisma.FantasyTransactionUpdateManyWithWhereWithoutLeagueInput[];
    deleteMany?: Prisma.FantasyTransactionScalarWhereInput | Prisma.FantasyTransactionScalarWhereInput[];
};
export type FantasyTransactionCreateNestedManyWithoutTeamInput = {
    create?: Prisma.XOR<Prisma.FantasyTransactionCreateWithoutTeamInput, Prisma.FantasyTransactionUncheckedCreateWithoutTeamInput> | Prisma.FantasyTransactionCreateWithoutTeamInput[] | Prisma.FantasyTransactionUncheckedCreateWithoutTeamInput[];
    connectOrCreate?: Prisma.FantasyTransactionCreateOrConnectWithoutTeamInput | Prisma.FantasyTransactionCreateOrConnectWithoutTeamInput[];
    createMany?: Prisma.FantasyTransactionCreateManyTeamInputEnvelope;
    connect?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
};
export type FantasyTransactionUncheckedCreateNestedManyWithoutTeamInput = {
    create?: Prisma.XOR<Prisma.FantasyTransactionCreateWithoutTeamInput, Prisma.FantasyTransactionUncheckedCreateWithoutTeamInput> | Prisma.FantasyTransactionCreateWithoutTeamInput[] | Prisma.FantasyTransactionUncheckedCreateWithoutTeamInput[];
    connectOrCreate?: Prisma.FantasyTransactionCreateOrConnectWithoutTeamInput | Prisma.FantasyTransactionCreateOrConnectWithoutTeamInput[];
    createMany?: Prisma.FantasyTransactionCreateManyTeamInputEnvelope;
    connect?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
};
export type FantasyTransactionUpdateManyWithoutTeamNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyTransactionCreateWithoutTeamInput, Prisma.FantasyTransactionUncheckedCreateWithoutTeamInput> | Prisma.FantasyTransactionCreateWithoutTeamInput[] | Prisma.FantasyTransactionUncheckedCreateWithoutTeamInput[];
    connectOrCreate?: Prisma.FantasyTransactionCreateOrConnectWithoutTeamInput | Prisma.FantasyTransactionCreateOrConnectWithoutTeamInput[];
    upsert?: Prisma.FantasyTransactionUpsertWithWhereUniqueWithoutTeamInput | Prisma.FantasyTransactionUpsertWithWhereUniqueWithoutTeamInput[];
    createMany?: Prisma.FantasyTransactionCreateManyTeamInputEnvelope;
    set?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
    disconnect?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
    delete?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
    connect?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
    update?: Prisma.FantasyTransactionUpdateWithWhereUniqueWithoutTeamInput | Prisma.FantasyTransactionUpdateWithWhereUniqueWithoutTeamInput[];
    updateMany?: Prisma.FantasyTransactionUpdateManyWithWhereWithoutTeamInput | Prisma.FantasyTransactionUpdateManyWithWhereWithoutTeamInput[];
    deleteMany?: Prisma.FantasyTransactionScalarWhereInput | Prisma.FantasyTransactionScalarWhereInput[];
};
export type FantasyTransactionUncheckedUpdateManyWithoutTeamNestedInput = {
    create?: Prisma.XOR<Prisma.FantasyTransactionCreateWithoutTeamInput, Prisma.FantasyTransactionUncheckedCreateWithoutTeamInput> | Prisma.FantasyTransactionCreateWithoutTeamInput[] | Prisma.FantasyTransactionUncheckedCreateWithoutTeamInput[];
    connectOrCreate?: Prisma.FantasyTransactionCreateOrConnectWithoutTeamInput | Prisma.FantasyTransactionCreateOrConnectWithoutTeamInput[];
    upsert?: Prisma.FantasyTransactionUpsertWithWhereUniqueWithoutTeamInput | Prisma.FantasyTransactionUpsertWithWhereUniqueWithoutTeamInput[];
    createMany?: Prisma.FantasyTransactionCreateManyTeamInputEnvelope;
    set?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
    disconnect?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
    delete?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
    connect?: Prisma.FantasyTransactionWhereUniqueInput | Prisma.FantasyTransactionWhereUniqueInput[];
    update?: Prisma.FantasyTransactionUpdateWithWhereUniqueWithoutTeamInput | Prisma.FantasyTransactionUpdateWithWhereUniqueWithoutTeamInput[];
    updateMany?: Prisma.FantasyTransactionUpdateManyWithWhereWithoutTeamInput | Prisma.FantasyTransactionUpdateManyWithWhereWithoutTeamInput[];
    deleteMany?: Prisma.FantasyTransactionScalarWhereInput | Prisma.FantasyTransactionScalarWhereInput[];
};
export type FantasyTransactionCreateWithoutPlayerInput = {
    transactionId?: string;
    transactionType?: string | null;
    transactionDate?: Date | string | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutTransactionsInput;
    team?: Prisma.FantasyTeamCreateNestedOneWithoutTransactionsInput;
};
export type FantasyTransactionUncheckedCreateWithoutPlayerInput = {
    transactionId?: string;
    leagueId?: string | null;
    teamId?: string | null;
    transactionType?: string | null;
    transactionDate?: Date | string | null;
};
export type FantasyTransactionCreateOrConnectWithoutPlayerInput = {
    where: Prisma.FantasyTransactionWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyTransactionCreateWithoutPlayerInput, Prisma.FantasyTransactionUncheckedCreateWithoutPlayerInput>;
};
export type FantasyTransactionCreateManyPlayerInputEnvelope = {
    data: Prisma.FantasyTransactionCreateManyPlayerInput | Prisma.FantasyTransactionCreateManyPlayerInput[];
    skipDuplicates?: boolean;
};
export type FantasyTransactionUpsertWithWhereUniqueWithoutPlayerInput = {
    where: Prisma.FantasyTransactionWhereUniqueInput;
    update: Prisma.XOR<Prisma.FantasyTransactionUpdateWithoutPlayerInput, Prisma.FantasyTransactionUncheckedUpdateWithoutPlayerInput>;
    create: Prisma.XOR<Prisma.FantasyTransactionCreateWithoutPlayerInput, Prisma.FantasyTransactionUncheckedCreateWithoutPlayerInput>;
};
export type FantasyTransactionUpdateWithWhereUniqueWithoutPlayerInput = {
    where: Prisma.FantasyTransactionWhereUniqueInput;
    data: Prisma.XOR<Prisma.FantasyTransactionUpdateWithoutPlayerInput, Prisma.FantasyTransactionUncheckedUpdateWithoutPlayerInput>;
};
export type FantasyTransactionUpdateManyWithWhereWithoutPlayerInput = {
    where: Prisma.FantasyTransactionScalarWhereInput;
    data: Prisma.XOR<Prisma.FantasyTransactionUpdateManyMutationInput, Prisma.FantasyTransactionUncheckedUpdateManyWithoutPlayerInput>;
};
export type FantasyTransactionScalarWhereInput = {
    AND?: Prisma.FantasyTransactionScalarWhereInput | Prisma.FantasyTransactionScalarWhereInput[];
    OR?: Prisma.FantasyTransactionScalarWhereInput[];
    NOT?: Prisma.FantasyTransactionScalarWhereInput | Prisma.FantasyTransactionScalarWhereInput[];
    transactionId?: Prisma.UuidFilter<"FantasyTransaction"> | string;
    leagueId?: Prisma.UuidNullableFilter<"FantasyTransaction"> | string | null;
    teamId?: Prisma.UuidNullableFilter<"FantasyTransaction"> | string | null;
    playerId?: Prisma.IntNullableFilter<"FantasyTransaction"> | number | null;
    transactionType?: Prisma.StringNullableFilter<"FantasyTransaction"> | string | null;
    transactionDate?: Prisma.DateTimeNullableFilter<"FantasyTransaction"> | Date | string | null;
};
export type FantasyTransactionCreateWithoutLeagueInput = {
    transactionId?: string;
    transactionType?: string | null;
    transactionDate?: Date | string | null;
    team?: Prisma.FantasyTeamCreateNestedOneWithoutTransactionsInput;
    player?: Prisma.MlbPlayerCreateNestedOneWithoutTransactionsInput;
};
export type FantasyTransactionUncheckedCreateWithoutLeagueInput = {
    transactionId?: string;
    teamId?: string | null;
    playerId?: number | null;
    transactionType?: string | null;
    transactionDate?: Date | string | null;
};
export type FantasyTransactionCreateOrConnectWithoutLeagueInput = {
    where: Prisma.FantasyTransactionWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyTransactionCreateWithoutLeagueInput, Prisma.FantasyTransactionUncheckedCreateWithoutLeagueInput>;
};
export type FantasyTransactionCreateManyLeagueInputEnvelope = {
    data: Prisma.FantasyTransactionCreateManyLeagueInput | Prisma.FantasyTransactionCreateManyLeagueInput[];
    skipDuplicates?: boolean;
};
export type FantasyTransactionUpsertWithWhereUniqueWithoutLeagueInput = {
    where: Prisma.FantasyTransactionWhereUniqueInput;
    update: Prisma.XOR<Prisma.FantasyTransactionUpdateWithoutLeagueInput, Prisma.FantasyTransactionUncheckedUpdateWithoutLeagueInput>;
    create: Prisma.XOR<Prisma.FantasyTransactionCreateWithoutLeagueInput, Prisma.FantasyTransactionUncheckedCreateWithoutLeagueInput>;
};
export type FantasyTransactionUpdateWithWhereUniqueWithoutLeagueInput = {
    where: Prisma.FantasyTransactionWhereUniqueInput;
    data: Prisma.XOR<Prisma.FantasyTransactionUpdateWithoutLeagueInput, Prisma.FantasyTransactionUncheckedUpdateWithoutLeagueInput>;
};
export type FantasyTransactionUpdateManyWithWhereWithoutLeagueInput = {
    where: Prisma.FantasyTransactionScalarWhereInput;
    data: Prisma.XOR<Prisma.FantasyTransactionUpdateManyMutationInput, Prisma.FantasyTransactionUncheckedUpdateManyWithoutLeagueInput>;
};
export type FantasyTransactionCreateWithoutTeamInput = {
    transactionId?: string;
    transactionType?: string | null;
    transactionDate?: Date | string | null;
    league?: Prisma.FantasyLeagueCreateNestedOneWithoutTransactionsInput;
    player?: Prisma.MlbPlayerCreateNestedOneWithoutTransactionsInput;
};
export type FantasyTransactionUncheckedCreateWithoutTeamInput = {
    transactionId?: string;
    leagueId?: string | null;
    playerId?: number | null;
    transactionType?: string | null;
    transactionDate?: Date | string | null;
};
export type FantasyTransactionCreateOrConnectWithoutTeamInput = {
    where: Prisma.FantasyTransactionWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyTransactionCreateWithoutTeamInput, Prisma.FantasyTransactionUncheckedCreateWithoutTeamInput>;
};
export type FantasyTransactionCreateManyTeamInputEnvelope = {
    data: Prisma.FantasyTransactionCreateManyTeamInput | Prisma.FantasyTransactionCreateManyTeamInput[];
    skipDuplicates?: boolean;
};
export type FantasyTransactionUpsertWithWhereUniqueWithoutTeamInput = {
    where: Prisma.FantasyTransactionWhereUniqueInput;
    update: Prisma.XOR<Prisma.FantasyTransactionUpdateWithoutTeamInput, Prisma.FantasyTransactionUncheckedUpdateWithoutTeamInput>;
    create: Prisma.XOR<Prisma.FantasyTransactionCreateWithoutTeamInput, Prisma.FantasyTransactionUncheckedCreateWithoutTeamInput>;
};
export type FantasyTransactionUpdateWithWhereUniqueWithoutTeamInput = {
    where: Prisma.FantasyTransactionWhereUniqueInput;
    data: Prisma.XOR<Prisma.FantasyTransactionUpdateWithoutTeamInput, Prisma.FantasyTransactionUncheckedUpdateWithoutTeamInput>;
};
export type FantasyTransactionUpdateManyWithWhereWithoutTeamInput = {
    where: Prisma.FantasyTransactionScalarWhereInput;
    data: Prisma.XOR<Prisma.FantasyTransactionUpdateManyMutationInput, Prisma.FantasyTransactionUncheckedUpdateManyWithoutTeamInput>;
};
export type FantasyTransactionCreateManyPlayerInput = {
    transactionId?: string;
    leagueId?: string | null;
    teamId?: string | null;
    transactionType?: string | null;
    transactionDate?: Date | string | null;
};
export type FantasyTransactionUpdateWithoutPlayerInput = {
    transactionId?: Prisma.StringFieldUpdateOperationsInput | string;
    transactionType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    transactionDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutTransactionsNestedInput;
    team?: Prisma.FantasyTeamUpdateOneWithoutTransactionsNestedInput;
};
export type FantasyTransactionUncheckedUpdateWithoutPlayerInput = {
    transactionId?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    transactionType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    transactionDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type FantasyTransactionUncheckedUpdateManyWithoutPlayerInput = {
    transactionId?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    transactionType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    transactionDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type FantasyTransactionCreateManyLeagueInput = {
    transactionId?: string;
    teamId?: string | null;
    playerId?: number | null;
    transactionType?: string | null;
    transactionDate?: Date | string | null;
};
export type FantasyTransactionUpdateWithoutLeagueInput = {
    transactionId?: Prisma.StringFieldUpdateOperationsInput | string;
    transactionType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    transactionDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    team?: Prisma.FantasyTeamUpdateOneWithoutTransactionsNestedInput;
    player?: Prisma.MlbPlayerUpdateOneWithoutTransactionsNestedInput;
};
export type FantasyTransactionUncheckedUpdateWithoutLeagueInput = {
    transactionId?: Prisma.StringFieldUpdateOperationsInput | string;
    teamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    playerId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    transactionType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    transactionDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type FantasyTransactionUncheckedUpdateManyWithoutLeagueInput = {
    transactionId?: Prisma.StringFieldUpdateOperationsInput | string;
    teamId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    playerId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    transactionType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    transactionDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type FantasyTransactionCreateManyTeamInput = {
    transactionId?: string;
    leagueId?: string | null;
    playerId?: number | null;
    transactionType?: string | null;
    transactionDate?: Date | string | null;
};
export type FantasyTransactionUpdateWithoutTeamInput = {
    transactionId?: Prisma.StringFieldUpdateOperationsInput | string;
    transactionType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    transactionDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    league?: Prisma.FantasyLeagueUpdateOneWithoutTransactionsNestedInput;
    player?: Prisma.MlbPlayerUpdateOneWithoutTransactionsNestedInput;
};
export type FantasyTransactionUncheckedUpdateWithoutTeamInput = {
    transactionId?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    playerId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    transactionType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    transactionDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type FantasyTransactionUncheckedUpdateManyWithoutTeamInput = {
    transactionId?: Prisma.StringFieldUpdateOperationsInput | string;
    leagueId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    playerId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    transactionType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    transactionDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type FantasyTransactionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    transactionId?: boolean;
    leagueId?: boolean;
    teamId?: boolean;
    playerId?: boolean;
    transactionType?: boolean;
    transactionDate?: boolean;
    league?: boolean | Prisma.FantasyTransaction$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.FantasyTransaction$teamArgs<ExtArgs>;
    player?: boolean | Prisma.FantasyTransaction$playerArgs<ExtArgs>;
}, ExtArgs["result"]["fantasyTransaction"]>;
export type FantasyTransactionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    transactionId?: boolean;
    leagueId?: boolean;
    teamId?: boolean;
    playerId?: boolean;
    transactionType?: boolean;
    transactionDate?: boolean;
    league?: boolean | Prisma.FantasyTransaction$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.FantasyTransaction$teamArgs<ExtArgs>;
    player?: boolean | Prisma.FantasyTransaction$playerArgs<ExtArgs>;
}, ExtArgs["result"]["fantasyTransaction"]>;
export type FantasyTransactionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    transactionId?: boolean;
    leagueId?: boolean;
    teamId?: boolean;
    playerId?: boolean;
    transactionType?: boolean;
    transactionDate?: boolean;
    league?: boolean | Prisma.FantasyTransaction$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.FantasyTransaction$teamArgs<ExtArgs>;
    player?: boolean | Prisma.FantasyTransaction$playerArgs<ExtArgs>;
}, ExtArgs["result"]["fantasyTransaction"]>;
export type FantasyTransactionSelectScalar = {
    transactionId?: boolean;
    leagueId?: boolean;
    teamId?: boolean;
    playerId?: boolean;
    transactionType?: boolean;
    transactionDate?: boolean;
};
export type FantasyTransactionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"transactionId" | "leagueId" | "teamId" | "playerId" | "transactionType" | "transactionDate", ExtArgs["result"]["fantasyTransaction"]>;
export type FantasyTransactionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    league?: boolean | Prisma.FantasyTransaction$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.FantasyTransaction$teamArgs<ExtArgs>;
    player?: boolean | Prisma.FantasyTransaction$playerArgs<ExtArgs>;
};
export type FantasyTransactionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    league?: boolean | Prisma.FantasyTransaction$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.FantasyTransaction$teamArgs<ExtArgs>;
    player?: boolean | Prisma.FantasyTransaction$playerArgs<ExtArgs>;
};
export type FantasyTransactionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    league?: boolean | Prisma.FantasyTransaction$leagueArgs<ExtArgs>;
    team?: boolean | Prisma.FantasyTransaction$teamArgs<ExtArgs>;
    player?: boolean | Prisma.FantasyTransaction$playerArgs<ExtArgs>;
};
export type $FantasyTransactionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "FantasyTransaction";
    objects: {
        league: Prisma.$FantasyLeaguePayload<ExtArgs> | null;
        team: Prisma.$FantasyTeamPayload<ExtArgs> | null;
        player: Prisma.$MlbPlayerPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        transactionId: string;
        leagueId: string | null;
        teamId: string | null;
        playerId: number | null;
        transactionType: string | null;
        transactionDate: Date | null;
    }, ExtArgs["result"]["fantasyTransaction"]>;
    composites: {};
};
export type FantasyTransactionGetPayload<S extends boolean | null | undefined | FantasyTransactionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$FantasyTransactionPayload, S>;
export type FantasyTransactionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<FantasyTransactionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: FantasyTransactionCountAggregateInputType | true;
};
export interface FantasyTransactionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['FantasyTransaction'];
        meta: {
            name: 'FantasyTransaction';
        };
    };
    findUnique<T extends FantasyTransactionFindUniqueArgs>(args: Prisma.SelectSubset<T, FantasyTransactionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__FantasyTransactionClient<runtime.Types.Result.GetResult<Prisma.$FantasyTransactionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends FantasyTransactionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, FantasyTransactionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__FantasyTransactionClient<runtime.Types.Result.GetResult<Prisma.$FantasyTransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends FantasyTransactionFindFirstArgs>(args?: Prisma.SelectSubset<T, FantasyTransactionFindFirstArgs<ExtArgs>>): Prisma.Prisma__FantasyTransactionClient<runtime.Types.Result.GetResult<Prisma.$FantasyTransactionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends FantasyTransactionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, FantasyTransactionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__FantasyTransactionClient<runtime.Types.Result.GetResult<Prisma.$FantasyTransactionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends FantasyTransactionFindManyArgs>(args?: Prisma.SelectSubset<T, FantasyTransactionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyTransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends FantasyTransactionCreateArgs>(args: Prisma.SelectSubset<T, FantasyTransactionCreateArgs<ExtArgs>>): Prisma.Prisma__FantasyTransactionClient<runtime.Types.Result.GetResult<Prisma.$FantasyTransactionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends FantasyTransactionCreateManyArgs>(args?: Prisma.SelectSubset<T, FantasyTransactionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends FantasyTransactionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, FantasyTransactionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyTransactionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends FantasyTransactionDeleteArgs>(args: Prisma.SelectSubset<T, FantasyTransactionDeleteArgs<ExtArgs>>): Prisma.Prisma__FantasyTransactionClient<runtime.Types.Result.GetResult<Prisma.$FantasyTransactionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends FantasyTransactionUpdateArgs>(args: Prisma.SelectSubset<T, FantasyTransactionUpdateArgs<ExtArgs>>): Prisma.Prisma__FantasyTransactionClient<runtime.Types.Result.GetResult<Prisma.$FantasyTransactionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends FantasyTransactionDeleteManyArgs>(args?: Prisma.SelectSubset<T, FantasyTransactionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends FantasyTransactionUpdateManyArgs>(args: Prisma.SelectSubset<T, FantasyTransactionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends FantasyTransactionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, FantasyTransactionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FantasyTransactionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends FantasyTransactionUpsertArgs>(args: Prisma.SelectSubset<T, FantasyTransactionUpsertArgs<ExtArgs>>): Prisma.Prisma__FantasyTransactionClient<runtime.Types.Result.GetResult<Prisma.$FantasyTransactionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends FantasyTransactionCountArgs>(args?: Prisma.Subset<T, FantasyTransactionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], FantasyTransactionCountAggregateOutputType> : number>;
    aggregate<T extends FantasyTransactionAggregateArgs>(args: Prisma.Subset<T, FantasyTransactionAggregateArgs>): Prisma.PrismaPromise<GetFantasyTransactionAggregateType<T>>;
    groupBy<T extends FantasyTransactionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: FantasyTransactionGroupByArgs['orderBy'];
    } : {
        orderBy?: FantasyTransactionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, FantasyTransactionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFantasyTransactionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: FantasyTransactionFieldRefs;
}
export interface Prisma__FantasyTransactionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    league<T extends Prisma.FantasyTransaction$leagueArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyTransaction$leagueArgs<ExtArgs>>): Prisma.Prisma__FantasyLeagueClient<runtime.Types.Result.GetResult<Prisma.$FantasyLeaguePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    team<T extends Prisma.FantasyTransaction$teamArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyTransaction$teamArgs<ExtArgs>>): Prisma.Prisma__FantasyTeamClient<runtime.Types.Result.GetResult<Prisma.$FantasyTeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    player<T extends Prisma.FantasyTransaction$playerArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyTransaction$playerArgs<ExtArgs>>): Prisma.Prisma__MlbPlayerClient<runtime.Types.Result.GetResult<Prisma.$MlbPlayerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface FantasyTransactionFieldRefs {
    readonly transactionId: Prisma.FieldRef<"FantasyTransaction", 'String'>;
    readonly leagueId: Prisma.FieldRef<"FantasyTransaction", 'String'>;
    readonly teamId: Prisma.FieldRef<"FantasyTransaction", 'String'>;
    readonly playerId: Prisma.FieldRef<"FantasyTransaction", 'Int'>;
    readonly transactionType: Prisma.FieldRef<"FantasyTransaction", 'String'>;
    readonly transactionDate: Prisma.FieldRef<"FantasyTransaction", 'DateTime'>;
}
export type FantasyTransactionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTransactionSelect<ExtArgs> | null;
    omit?: Prisma.FantasyTransactionOmit<ExtArgs> | null;
    include?: Prisma.FantasyTransactionInclude<ExtArgs> | null;
    where: Prisma.FantasyTransactionWhereUniqueInput;
};
export type FantasyTransactionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTransactionSelect<ExtArgs> | null;
    omit?: Prisma.FantasyTransactionOmit<ExtArgs> | null;
    include?: Prisma.FantasyTransactionInclude<ExtArgs> | null;
    where: Prisma.FantasyTransactionWhereUniqueInput;
};
export type FantasyTransactionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FantasyTransactionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FantasyTransactionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FantasyTransactionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTransactionSelect<ExtArgs> | null;
    omit?: Prisma.FantasyTransactionOmit<ExtArgs> | null;
    include?: Prisma.FantasyTransactionInclude<ExtArgs> | null;
    data?: Prisma.XOR<Prisma.FantasyTransactionCreateInput, Prisma.FantasyTransactionUncheckedCreateInput>;
};
export type FantasyTransactionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.FantasyTransactionCreateManyInput | Prisma.FantasyTransactionCreateManyInput[];
    skipDuplicates?: boolean;
};
export type FantasyTransactionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTransactionSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FantasyTransactionOmit<ExtArgs> | null;
    data: Prisma.FantasyTransactionCreateManyInput | Prisma.FantasyTransactionCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.FantasyTransactionIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type FantasyTransactionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTransactionSelect<ExtArgs> | null;
    omit?: Prisma.FantasyTransactionOmit<ExtArgs> | null;
    include?: Prisma.FantasyTransactionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FantasyTransactionUpdateInput, Prisma.FantasyTransactionUncheckedUpdateInput>;
    where: Prisma.FantasyTransactionWhereUniqueInput;
};
export type FantasyTransactionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.FantasyTransactionUpdateManyMutationInput, Prisma.FantasyTransactionUncheckedUpdateManyInput>;
    where?: Prisma.FantasyTransactionWhereInput;
    limit?: number;
};
export type FantasyTransactionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTransactionSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FantasyTransactionOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FantasyTransactionUpdateManyMutationInput, Prisma.FantasyTransactionUncheckedUpdateManyInput>;
    where?: Prisma.FantasyTransactionWhereInput;
    limit?: number;
    include?: Prisma.FantasyTransactionIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type FantasyTransactionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTransactionSelect<ExtArgs> | null;
    omit?: Prisma.FantasyTransactionOmit<ExtArgs> | null;
    include?: Prisma.FantasyTransactionInclude<ExtArgs> | null;
    where: Prisma.FantasyTransactionWhereUniqueInput;
    create: Prisma.XOR<Prisma.FantasyTransactionCreateInput, Prisma.FantasyTransactionUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.FantasyTransactionUpdateInput, Prisma.FantasyTransactionUncheckedUpdateInput>;
};
export type FantasyTransactionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTransactionSelect<ExtArgs> | null;
    omit?: Prisma.FantasyTransactionOmit<ExtArgs> | null;
    include?: Prisma.FantasyTransactionInclude<ExtArgs> | null;
    where: Prisma.FantasyTransactionWhereUniqueInput;
};
export type FantasyTransactionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FantasyTransactionWhereInput;
    limit?: number;
};
export type FantasyTransaction$leagueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyLeagueSelect<ExtArgs> | null;
    omit?: Prisma.FantasyLeagueOmit<ExtArgs> | null;
    include?: Prisma.FantasyLeagueInclude<ExtArgs> | null;
    where?: Prisma.FantasyLeagueWhereInput;
};
export type FantasyTransaction$teamArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTeamSelect<ExtArgs> | null;
    omit?: Prisma.FantasyTeamOmit<ExtArgs> | null;
    include?: Prisma.FantasyTeamInclude<ExtArgs> | null;
    where?: Prisma.FantasyTeamWhereInput;
};
export type FantasyTransaction$playerArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbPlayerSelect<ExtArgs> | null;
    omit?: Prisma.MlbPlayerOmit<ExtArgs> | null;
    include?: Prisma.MlbPlayerInclude<ExtArgs> | null;
    where?: Prisma.MlbPlayerWhereInput;
};
export type FantasyTransactionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FantasyTransactionSelect<ExtArgs> | null;
    omit?: Prisma.FantasyTransactionOmit<ExtArgs> | null;
    include?: Prisma.FantasyTransactionInclude<ExtArgs> | null;
};
export {};
