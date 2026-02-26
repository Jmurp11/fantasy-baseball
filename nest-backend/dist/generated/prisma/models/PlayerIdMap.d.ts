import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type PlayerIdMapModel = runtime.Types.Result.DefaultSelection<Prisma.$PlayerIdMapPayload>;
export type AggregatePlayerIdMap = {
    _count: PlayerIdMapCountAggregateOutputType | null;
    _avg: PlayerIdMapAvgAggregateOutputType | null;
    _sum: PlayerIdMapSumAggregateOutputType | null;
    _min: PlayerIdMapMinAggregateOutputType | null;
    _max: PlayerIdMapMaxAggregateOutputType | null;
};
export type PlayerIdMapAvgAggregateOutputType = {
    id: number | null;
    playerId: number | null;
};
export type PlayerIdMapSumAggregateOutputType = {
    id: number | null;
    playerId: number | null;
};
export type PlayerIdMapMinAggregateOutputType = {
    id: number | null;
    retrosheetId: string | null;
    mlbId: string | null;
    yahooId: string | null;
    playerId: number | null;
};
export type PlayerIdMapMaxAggregateOutputType = {
    id: number | null;
    retrosheetId: string | null;
    mlbId: string | null;
    yahooId: string | null;
    playerId: number | null;
};
export type PlayerIdMapCountAggregateOutputType = {
    id: number;
    retrosheetId: number;
    mlbId: number;
    yahooId: number;
    playerId: number;
    _all: number;
};
export type PlayerIdMapAvgAggregateInputType = {
    id?: true;
    playerId?: true;
};
export type PlayerIdMapSumAggregateInputType = {
    id?: true;
    playerId?: true;
};
export type PlayerIdMapMinAggregateInputType = {
    id?: true;
    retrosheetId?: true;
    mlbId?: true;
    yahooId?: true;
    playerId?: true;
};
export type PlayerIdMapMaxAggregateInputType = {
    id?: true;
    retrosheetId?: true;
    mlbId?: true;
    yahooId?: true;
    playerId?: true;
};
export type PlayerIdMapCountAggregateInputType = {
    id?: true;
    retrosheetId?: true;
    mlbId?: true;
    yahooId?: true;
    playerId?: true;
    _all?: true;
};
export type PlayerIdMapAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PlayerIdMapWhereInput;
    orderBy?: Prisma.PlayerIdMapOrderByWithRelationInput | Prisma.PlayerIdMapOrderByWithRelationInput[];
    cursor?: Prisma.PlayerIdMapWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | PlayerIdMapCountAggregateInputType;
    _avg?: PlayerIdMapAvgAggregateInputType;
    _sum?: PlayerIdMapSumAggregateInputType;
    _min?: PlayerIdMapMinAggregateInputType;
    _max?: PlayerIdMapMaxAggregateInputType;
};
export type GetPlayerIdMapAggregateType<T extends PlayerIdMapAggregateArgs> = {
    [P in keyof T & keyof AggregatePlayerIdMap]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePlayerIdMap[P]> : Prisma.GetScalarType<T[P], AggregatePlayerIdMap[P]>;
};
export type PlayerIdMapGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PlayerIdMapWhereInput;
    orderBy?: Prisma.PlayerIdMapOrderByWithAggregationInput | Prisma.PlayerIdMapOrderByWithAggregationInput[];
    by: Prisma.PlayerIdMapScalarFieldEnum[] | Prisma.PlayerIdMapScalarFieldEnum;
    having?: Prisma.PlayerIdMapScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PlayerIdMapCountAggregateInputType | true;
    _avg?: PlayerIdMapAvgAggregateInputType;
    _sum?: PlayerIdMapSumAggregateInputType;
    _min?: PlayerIdMapMinAggregateInputType;
    _max?: PlayerIdMapMaxAggregateInputType;
};
export type PlayerIdMapGroupByOutputType = {
    id: number;
    retrosheetId: string | null;
    mlbId: string | null;
    yahooId: string | null;
    playerId: number | null;
    _count: PlayerIdMapCountAggregateOutputType | null;
    _avg: PlayerIdMapAvgAggregateOutputType | null;
    _sum: PlayerIdMapSumAggregateOutputType | null;
    _min: PlayerIdMapMinAggregateOutputType | null;
    _max: PlayerIdMapMaxAggregateOutputType | null;
};
type GetPlayerIdMapGroupByPayload<T extends PlayerIdMapGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PlayerIdMapGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PlayerIdMapGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PlayerIdMapGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PlayerIdMapGroupByOutputType[P]>;
}>>;
export type PlayerIdMapWhereInput = {
    AND?: Prisma.PlayerIdMapWhereInput | Prisma.PlayerIdMapWhereInput[];
    OR?: Prisma.PlayerIdMapWhereInput[];
    NOT?: Prisma.PlayerIdMapWhereInput | Prisma.PlayerIdMapWhereInput[];
    id?: Prisma.IntFilter<"PlayerIdMap"> | number;
    retrosheetId?: Prisma.StringNullableFilter<"PlayerIdMap"> | string | null;
    mlbId?: Prisma.StringNullableFilter<"PlayerIdMap"> | string | null;
    yahooId?: Prisma.StringNullableFilter<"PlayerIdMap"> | string | null;
    playerId?: Prisma.IntNullableFilter<"PlayerIdMap"> | number | null;
    player?: Prisma.XOR<Prisma.MlbPlayerNullableScalarRelationFilter, Prisma.MlbPlayerWhereInput> | null;
};
export type PlayerIdMapOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    retrosheetId?: Prisma.SortOrderInput | Prisma.SortOrder;
    mlbId?: Prisma.SortOrderInput | Prisma.SortOrder;
    yahooId?: Prisma.SortOrderInput | Prisma.SortOrder;
    playerId?: Prisma.SortOrderInput | Prisma.SortOrder;
    player?: Prisma.MlbPlayerOrderByWithRelationInput;
};
export type PlayerIdMapWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.PlayerIdMapWhereInput | Prisma.PlayerIdMapWhereInput[];
    OR?: Prisma.PlayerIdMapWhereInput[];
    NOT?: Prisma.PlayerIdMapWhereInput | Prisma.PlayerIdMapWhereInput[];
    retrosheetId?: Prisma.StringNullableFilter<"PlayerIdMap"> | string | null;
    mlbId?: Prisma.StringNullableFilter<"PlayerIdMap"> | string | null;
    yahooId?: Prisma.StringNullableFilter<"PlayerIdMap"> | string | null;
    playerId?: Prisma.IntNullableFilter<"PlayerIdMap"> | number | null;
    player?: Prisma.XOR<Prisma.MlbPlayerNullableScalarRelationFilter, Prisma.MlbPlayerWhereInput> | null;
}, "id">;
export type PlayerIdMapOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    retrosheetId?: Prisma.SortOrderInput | Prisma.SortOrder;
    mlbId?: Prisma.SortOrderInput | Prisma.SortOrder;
    yahooId?: Prisma.SortOrderInput | Prisma.SortOrder;
    playerId?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.PlayerIdMapCountOrderByAggregateInput;
    _avg?: Prisma.PlayerIdMapAvgOrderByAggregateInput;
    _max?: Prisma.PlayerIdMapMaxOrderByAggregateInput;
    _min?: Prisma.PlayerIdMapMinOrderByAggregateInput;
    _sum?: Prisma.PlayerIdMapSumOrderByAggregateInput;
};
export type PlayerIdMapScalarWhereWithAggregatesInput = {
    AND?: Prisma.PlayerIdMapScalarWhereWithAggregatesInput | Prisma.PlayerIdMapScalarWhereWithAggregatesInput[];
    OR?: Prisma.PlayerIdMapScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PlayerIdMapScalarWhereWithAggregatesInput | Prisma.PlayerIdMapScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"PlayerIdMap"> | number;
    retrosheetId?: Prisma.StringNullableWithAggregatesFilter<"PlayerIdMap"> | string | null;
    mlbId?: Prisma.StringNullableWithAggregatesFilter<"PlayerIdMap"> | string | null;
    yahooId?: Prisma.StringNullableWithAggregatesFilter<"PlayerIdMap"> | string | null;
    playerId?: Prisma.IntNullableWithAggregatesFilter<"PlayerIdMap"> | number | null;
};
export type PlayerIdMapCreateInput = {
    retrosheetId?: string | null;
    mlbId?: string | null;
    yahooId?: string | null;
    player?: Prisma.MlbPlayerCreateNestedOneWithoutPlayerIdMapsInput;
};
export type PlayerIdMapUncheckedCreateInput = {
    id?: number;
    retrosheetId?: string | null;
    mlbId?: string | null;
    yahooId?: string | null;
    playerId?: number | null;
};
export type PlayerIdMapUpdateInput = {
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    yahooId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    player?: Prisma.MlbPlayerUpdateOneWithoutPlayerIdMapsNestedInput;
};
export type PlayerIdMapUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    yahooId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    playerId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type PlayerIdMapCreateManyInput = {
    id?: number;
    retrosheetId?: string | null;
    mlbId?: string | null;
    yahooId?: string | null;
    playerId?: number | null;
};
export type PlayerIdMapUpdateManyMutationInput = {
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    yahooId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type PlayerIdMapUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    yahooId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    playerId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type PlayerIdMapListRelationFilter = {
    every?: Prisma.PlayerIdMapWhereInput;
    some?: Prisma.PlayerIdMapWhereInput;
    none?: Prisma.PlayerIdMapWhereInput;
};
export type PlayerIdMapOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type PlayerIdMapCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    retrosheetId?: Prisma.SortOrder;
    mlbId?: Prisma.SortOrder;
    yahooId?: Prisma.SortOrder;
    playerId?: Prisma.SortOrder;
};
export type PlayerIdMapAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    playerId?: Prisma.SortOrder;
};
export type PlayerIdMapMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    retrosheetId?: Prisma.SortOrder;
    mlbId?: Prisma.SortOrder;
    yahooId?: Prisma.SortOrder;
    playerId?: Prisma.SortOrder;
};
export type PlayerIdMapMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    retrosheetId?: Prisma.SortOrder;
    mlbId?: Prisma.SortOrder;
    yahooId?: Prisma.SortOrder;
    playerId?: Prisma.SortOrder;
};
export type PlayerIdMapSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    playerId?: Prisma.SortOrder;
};
export type PlayerIdMapCreateNestedManyWithoutPlayerInput = {
    create?: Prisma.XOR<Prisma.PlayerIdMapCreateWithoutPlayerInput, Prisma.PlayerIdMapUncheckedCreateWithoutPlayerInput> | Prisma.PlayerIdMapCreateWithoutPlayerInput[] | Prisma.PlayerIdMapUncheckedCreateWithoutPlayerInput[];
    connectOrCreate?: Prisma.PlayerIdMapCreateOrConnectWithoutPlayerInput | Prisma.PlayerIdMapCreateOrConnectWithoutPlayerInput[];
    createMany?: Prisma.PlayerIdMapCreateManyPlayerInputEnvelope;
    connect?: Prisma.PlayerIdMapWhereUniqueInput | Prisma.PlayerIdMapWhereUniqueInput[];
};
export type PlayerIdMapUncheckedCreateNestedManyWithoutPlayerInput = {
    create?: Prisma.XOR<Prisma.PlayerIdMapCreateWithoutPlayerInput, Prisma.PlayerIdMapUncheckedCreateWithoutPlayerInput> | Prisma.PlayerIdMapCreateWithoutPlayerInput[] | Prisma.PlayerIdMapUncheckedCreateWithoutPlayerInput[];
    connectOrCreate?: Prisma.PlayerIdMapCreateOrConnectWithoutPlayerInput | Prisma.PlayerIdMapCreateOrConnectWithoutPlayerInput[];
    createMany?: Prisma.PlayerIdMapCreateManyPlayerInputEnvelope;
    connect?: Prisma.PlayerIdMapWhereUniqueInput | Prisma.PlayerIdMapWhereUniqueInput[];
};
export type PlayerIdMapUpdateManyWithoutPlayerNestedInput = {
    create?: Prisma.XOR<Prisma.PlayerIdMapCreateWithoutPlayerInput, Prisma.PlayerIdMapUncheckedCreateWithoutPlayerInput> | Prisma.PlayerIdMapCreateWithoutPlayerInput[] | Prisma.PlayerIdMapUncheckedCreateWithoutPlayerInput[];
    connectOrCreate?: Prisma.PlayerIdMapCreateOrConnectWithoutPlayerInput | Prisma.PlayerIdMapCreateOrConnectWithoutPlayerInput[];
    upsert?: Prisma.PlayerIdMapUpsertWithWhereUniqueWithoutPlayerInput | Prisma.PlayerIdMapUpsertWithWhereUniqueWithoutPlayerInput[];
    createMany?: Prisma.PlayerIdMapCreateManyPlayerInputEnvelope;
    set?: Prisma.PlayerIdMapWhereUniqueInput | Prisma.PlayerIdMapWhereUniqueInput[];
    disconnect?: Prisma.PlayerIdMapWhereUniqueInput | Prisma.PlayerIdMapWhereUniqueInput[];
    delete?: Prisma.PlayerIdMapWhereUniqueInput | Prisma.PlayerIdMapWhereUniqueInput[];
    connect?: Prisma.PlayerIdMapWhereUniqueInput | Prisma.PlayerIdMapWhereUniqueInput[];
    update?: Prisma.PlayerIdMapUpdateWithWhereUniqueWithoutPlayerInput | Prisma.PlayerIdMapUpdateWithWhereUniqueWithoutPlayerInput[];
    updateMany?: Prisma.PlayerIdMapUpdateManyWithWhereWithoutPlayerInput | Prisma.PlayerIdMapUpdateManyWithWhereWithoutPlayerInput[];
    deleteMany?: Prisma.PlayerIdMapScalarWhereInput | Prisma.PlayerIdMapScalarWhereInput[];
};
export type PlayerIdMapUncheckedUpdateManyWithoutPlayerNestedInput = {
    create?: Prisma.XOR<Prisma.PlayerIdMapCreateWithoutPlayerInput, Prisma.PlayerIdMapUncheckedCreateWithoutPlayerInput> | Prisma.PlayerIdMapCreateWithoutPlayerInput[] | Prisma.PlayerIdMapUncheckedCreateWithoutPlayerInput[];
    connectOrCreate?: Prisma.PlayerIdMapCreateOrConnectWithoutPlayerInput | Prisma.PlayerIdMapCreateOrConnectWithoutPlayerInput[];
    upsert?: Prisma.PlayerIdMapUpsertWithWhereUniqueWithoutPlayerInput | Prisma.PlayerIdMapUpsertWithWhereUniqueWithoutPlayerInput[];
    createMany?: Prisma.PlayerIdMapCreateManyPlayerInputEnvelope;
    set?: Prisma.PlayerIdMapWhereUniqueInput | Prisma.PlayerIdMapWhereUniqueInput[];
    disconnect?: Prisma.PlayerIdMapWhereUniqueInput | Prisma.PlayerIdMapWhereUniqueInput[];
    delete?: Prisma.PlayerIdMapWhereUniqueInput | Prisma.PlayerIdMapWhereUniqueInput[];
    connect?: Prisma.PlayerIdMapWhereUniqueInput | Prisma.PlayerIdMapWhereUniqueInput[];
    update?: Prisma.PlayerIdMapUpdateWithWhereUniqueWithoutPlayerInput | Prisma.PlayerIdMapUpdateWithWhereUniqueWithoutPlayerInput[];
    updateMany?: Prisma.PlayerIdMapUpdateManyWithWhereWithoutPlayerInput | Prisma.PlayerIdMapUpdateManyWithWhereWithoutPlayerInput[];
    deleteMany?: Prisma.PlayerIdMapScalarWhereInput | Prisma.PlayerIdMapScalarWhereInput[];
};
export type PlayerIdMapCreateWithoutPlayerInput = {
    retrosheetId?: string | null;
    mlbId?: string | null;
    yahooId?: string | null;
};
export type PlayerIdMapUncheckedCreateWithoutPlayerInput = {
    id?: number;
    retrosheetId?: string | null;
    mlbId?: string | null;
    yahooId?: string | null;
};
export type PlayerIdMapCreateOrConnectWithoutPlayerInput = {
    where: Prisma.PlayerIdMapWhereUniqueInput;
    create: Prisma.XOR<Prisma.PlayerIdMapCreateWithoutPlayerInput, Prisma.PlayerIdMapUncheckedCreateWithoutPlayerInput>;
};
export type PlayerIdMapCreateManyPlayerInputEnvelope = {
    data: Prisma.PlayerIdMapCreateManyPlayerInput | Prisma.PlayerIdMapCreateManyPlayerInput[];
    skipDuplicates?: boolean;
};
export type PlayerIdMapUpsertWithWhereUniqueWithoutPlayerInput = {
    where: Prisma.PlayerIdMapWhereUniqueInput;
    update: Prisma.XOR<Prisma.PlayerIdMapUpdateWithoutPlayerInput, Prisma.PlayerIdMapUncheckedUpdateWithoutPlayerInput>;
    create: Prisma.XOR<Prisma.PlayerIdMapCreateWithoutPlayerInput, Prisma.PlayerIdMapUncheckedCreateWithoutPlayerInput>;
};
export type PlayerIdMapUpdateWithWhereUniqueWithoutPlayerInput = {
    where: Prisma.PlayerIdMapWhereUniqueInput;
    data: Prisma.XOR<Prisma.PlayerIdMapUpdateWithoutPlayerInput, Prisma.PlayerIdMapUncheckedUpdateWithoutPlayerInput>;
};
export type PlayerIdMapUpdateManyWithWhereWithoutPlayerInput = {
    where: Prisma.PlayerIdMapScalarWhereInput;
    data: Prisma.XOR<Prisma.PlayerIdMapUpdateManyMutationInput, Prisma.PlayerIdMapUncheckedUpdateManyWithoutPlayerInput>;
};
export type PlayerIdMapScalarWhereInput = {
    AND?: Prisma.PlayerIdMapScalarWhereInput | Prisma.PlayerIdMapScalarWhereInput[];
    OR?: Prisma.PlayerIdMapScalarWhereInput[];
    NOT?: Prisma.PlayerIdMapScalarWhereInput | Prisma.PlayerIdMapScalarWhereInput[];
    id?: Prisma.IntFilter<"PlayerIdMap"> | number;
    retrosheetId?: Prisma.StringNullableFilter<"PlayerIdMap"> | string | null;
    mlbId?: Prisma.StringNullableFilter<"PlayerIdMap"> | string | null;
    yahooId?: Prisma.StringNullableFilter<"PlayerIdMap"> | string | null;
    playerId?: Prisma.IntNullableFilter<"PlayerIdMap"> | number | null;
};
export type PlayerIdMapCreateManyPlayerInput = {
    id?: number;
    retrosheetId?: string | null;
    mlbId?: string | null;
    yahooId?: string | null;
};
export type PlayerIdMapUpdateWithoutPlayerInput = {
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    yahooId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type PlayerIdMapUncheckedUpdateWithoutPlayerInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    yahooId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type PlayerIdMapUncheckedUpdateManyWithoutPlayerInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    retrosheetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mlbId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    yahooId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type PlayerIdMapSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    retrosheetId?: boolean;
    mlbId?: boolean;
    yahooId?: boolean;
    playerId?: boolean;
    player?: boolean | Prisma.PlayerIdMap$playerArgs<ExtArgs>;
}, ExtArgs["result"]["playerIdMap"]>;
export type PlayerIdMapSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    retrosheetId?: boolean;
    mlbId?: boolean;
    yahooId?: boolean;
    playerId?: boolean;
    player?: boolean | Prisma.PlayerIdMap$playerArgs<ExtArgs>;
}, ExtArgs["result"]["playerIdMap"]>;
export type PlayerIdMapSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    retrosheetId?: boolean;
    mlbId?: boolean;
    yahooId?: boolean;
    playerId?: boolean;
    player?: boolean | Prisma.PlayerIdMap$playerArgs<ExtArgs>;
}, ExtArgs["result"]["playerIdMap"]>;
export type PlayerIdMapSelectScalar = {
    id?: boolean;
    retrosheetId?: boolean;
    mlbId?: boolean;
    yahooId?: boolean;
    playerId?: boolean;
};
export type PlayerIdMapOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "retrosheetId" | "mlbId" | "yahooId" | "playerId", ExtArgs["result"]["playerIdMap"]>;
export type PlayerIdMapInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    player?: boolean | Prisma.PlayerIdMap$playerArgs<ExtArgs>;
};
export type PlayerIdMapIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    player?: boolean | Prisma.PlayerIdMap$playerArgs<ExtArgs>;
};
export type PlayerIdMapIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    player?: boolean | Prisma.PlayerIdMap$playerArgs<ExtArgs>;
};
export type $PlayerIdMapPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "PlayerIdMap";
    objects: {
        player: Prisma.$MlbPlayerPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        retrosheetId: string | null;
        mlbId: string | null;
        yahooId: string | null;
        playerId: number | null;
    }, ExtArgs["result"]["playerIdMap"]>;
    composites: {};
};
export type PlayerIdMapGetPayload<S extends boolean | null | undefined | PlayerIdMapDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PlayerIdMapPayload, S>;
export type PlayerIdMapCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PlayerIdMapFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PlayerIdMapCountAggregateInputType | true;
};
export interface PlayerIdMapDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['PlayerIdMap'];
        meta: {
            name: 'PlayerIdMap';
        };
    };
    findUnique<T extends PlayerIdMapFindUniqueArgs>(args: Prisma.SelectSubset<T, PlayerIdMapFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PlayerIdMapClient<runtime.Types.Result.GetResult<Prisma.$PlayerIdMapPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends PlayerIdMapFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PlayerIdMapFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PlayerIdMapClient<runtime.Types.Result.GetResult<Prisma.$PlayerIdMapPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends PlayerIdMapFindFirstArgs>(args?: Prisma.SelectSubset<T, PlayerIdMapFindFirstArgs<ExtArgs>>): Prisma.Prisma__PlayerIdMapClient<runtime.Types.Result.GetResult<Prisma.$PlayerIdMapPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends PlayerIdMapFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PlayerIdMapFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PlayerIdMapClient<runtime.Types.Result.GetResult<Prisma.$PlayerIdMapPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends PlayerIdMapFindManyArgs>(args?: Prisma.SelectSubset<T, PlayerIdMapFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PlayerIdMapPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends PlayerIdMapCreateArgs>(args: Prisma.SelectSubset<T, PlayerIdMapCreateArgs<ExtArgs>>): Prisma.Prisma__PlayerIdMapClient<runtime.Types.Result.GetResult<Prisma.$PlayerIdMapPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends PlayerIdMapCreateManyArgs>(args?: Prisma.SelectSubset<T, PlayerIdMapCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends PlayerIdMapCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, PlayerIdMapCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PlayerIdMapPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends PlayerIdMapDeleteArgs>(args: Prisma.SelectSubset<T, PlayerIdMapDeleteArgs<ExtArgs>>): Prisma.Prisma__PlayerIdMapClient<runtime.Types.Result.GetResult<Prisma.$PlayerIdMapPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends PlayerIdMapUpdateArgs>(args: Prisma.SelectSubset<T, PlayerIdMapUpdateArgs<ExtArgs>>): Prisma.Prisma__PlayerIdMapClient<runtime.Types.Result.GetResult<Prisma.$PlayerIdMapPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends PlayerIdMapDeleteManyArgs>(args?: Prisma.SelectSubset<T, PlayerIdMapDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends PlayerIdMapUpdateManyArgs>(args: Prisma.SelectSubset<T, PlayerIdMapUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends PlayerIdMapUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, PlayerIdMapUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PlayerIdMapPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends PlayerIdMapUpsertArgs>(args: Prisma.SelectSubset<T, PlayerIdMapUpsertArgs<ExtArgs>>): Prisma.Prisma__PlayerIdMapClient<runtime.Types.Result.GetResult<Prisma.$PlayerIdMapPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends PlayerIdMapCountArgs>(args?: Prisma.Subset<T, PlayerIdMapCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PlayerIdMapCountAggregateOutputType> : number>;
    aggregate<T extends PlayerIdMapAggregateArgs>(args: Prisma.Subset<T, PlayerIdMapAggregateArgs>): Prisma.PrismaPromise<GetPlayerIdMapAggregateType<T>>;
    groupBy<T extends PlayerIdMapGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PlayerIdMapGroupByArgs['orderBy'];
    } : {
        orderBy?: PlayerIdMapGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PlayerIdMapGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPlayerIdMapGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: PlayerIdMapFieldRefs;
}
export interface Prisma__PlayerIdMapClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    player<T extends Prisma.PlayerIdMap$playerArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PlayerIdMap$playerArgs<ExtArgs>>): Prisma.Prisma__MlbPlayerClient<runtime.Types.Result.GetResult<Prisma.$MlbPlayerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface PlayerIdMapFieldRefs {
    readonly id: Prisma.FieldRef<"PlayerIdMap", 'Int'>;
    readonly retrosheetId: Prisma.FieldRef<"PlayerIdMap", 'String'>;
    readonly mlbId: Prisma.FieldRef<"PlayerIdMap", 'String'>;
    readonly yahooId: Prisma.FieldRef<"PlayerIdMap", 'String'>;
    readonly playerId: Prisma.FieldRef<"PlayerIdMap", 'Int'>;
}
export type PlayerIdMapFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PlayerIdMapSelect<ExtArgs> | null;
    omit?: Prisma.PlayerIdMapOmit<ExtArgs> | null;
    include?: Prisma.PlayerIdMapInclude<ExtArgs> | null;
    where: Prisma.PlayerIdMapWhereUniqueInput;
};
export type PlayerIdMapFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PlayerIdMapSelect<ExtArgs> | null;
    omit?: Prisma.PlayerIdMapOmit<ExtArgs> | null;
    include?: Prisma.PlayerIdMapInclude<ExtArgs> | null;
    where: Prisma.PlayerIdMapWhereUniqueInput;
};
export type PlayerIdMapFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type PlayerIdMapFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type PlayerIdMapFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type PlayerIdMapCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PlayerIdMapSelect<ExtArgs> | null;
    omit?: Prisma.PlayerIdMapOmit<ExtArgs> | null;
    include?: Prisma.PlayerIdMapInclude<ExtArgs> | null;
    data?: Prisma.XOR<Prisma.PlayerIdMapCreateInput, Prisma.PlayerIdMapUncheckedCreateInput>;
};
export type PlayerIdMapCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.PlayerIdMapCreateManyInput | Prisma.PlayerIdMapCreateManyInput[];
    skipDuplicates?: boolean;
};
export type PlayerIdMapCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PlayerIdMapSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PlayerIdMapOmit<ExtArgs> | null;
    data: Prisma.PlayerIdMapCreateManyInput | Prisma.PlayerIdMapCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.PlayerIdMapIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type PlayerIdMapUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PlayerIdMapSelect<ExtArgs> | null;
    omit?: Prisma.PlayerIdMapOmit<ExtArgs> | null;
    include?: Prisma.PlayerIdMapInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PlayerIdMapUpdateInput, Prisma.PlayerIdMapUncheckedUpdateInput>;
    where: Prisma.PlayerIdMapWhereUniqueInput;
};
export type PlayerIdMapUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.PlayerIdMapUpdateManyMutationInput, Prisma.PlayerIdMapUncheckedUpdateManyInput>;
    where?: Prisma.PlayerIdMapWhereInput;
    limit?: number;
};
export type PlayerIdMapUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PlayerIdMapSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PlayerIdMapOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PlayerIdMapUpdateManyMutationInput, Prisma.PlayerIdMapUncheckedUpdateManyInput>;
    where?: Prisma.PlayerIdMapWhereInput;
    limit?: number;
    include?: Prisma.PlayerIdMapIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type PlayerIdMapUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PlayerIdMapSelect<ExtArgs> | null;
    omit?: Prisma.PlayerIdMapOmit<ExtArgs> | null;
    include?: Prisma.PlayerIdMapInclude<ExtArgs> | null;
    where: Prisma.PlayerIdMapWhereUniqueInput;
    create: Prisma.XOR<Prisma.PlayerIdMapCreateInput, Prisma.PlayerIdMapUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.PlayerIdMapUpdateInput, Prisma.PlayerIdMapUncheckedUpdateInput>;
};
export type PlayerIdMapDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PlayerIdMapSelect<ExtArgs> | null;
    omit?: Prisma.PlayerIdMapOmit<ExtArgs> | null;
    include?: Prisma.PlayerIdMapInclude<ExtArgs> | null;
    where: Prisma.PlayerIdMapWhereUniqueInput;
};
export type PlayerIdMapDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PlayerIdMapWhereInput;
    limit?: number;
};
export type PlayerIdMap$playerArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MlbPlayerSelect<ExtArgs> | null;
    omit?: Prisma.MlbPlayerOmit<ExtArgs> | null;
    include?: Prisma.MlbPlayerInclude<ExtArgs> | null;
    where?: Prisma.MlbPlayerWhereInput;
};
export type PlayerIdMapDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PlayerIdMapSelect<ExtArgs> | null;
    omit?: Prisma.PlayerIdMapOmit<ExtArgs> | null;
    include?: Prisma.PlayerIdMapInclude<ExtArgs> | null;
};
export {};
