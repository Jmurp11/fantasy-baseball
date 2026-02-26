import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type WaiverPriorityModel = runtime.Types.Result.DefaultSelection<Prisma.$WaiverPriorityPayload>;
export type AggregateWaiverPriority = {
    _count: WaiverPriorityCountAggregateOutputType | null;
    _avg: WaiverPriorityAvgAggregateOutputType | null;
    _sum: WaiverPrioritySumAggregateOutputType | null;
    _min: WaiverPriorityMinAggregateOutputType | null;
    _max: WaiverPriorityMaxAggregateOutputType | null;
};
export type WaiverPriorityAvgAggregateOutputType = {
    priorityRank: number | null;
};
export type WaiverPrioritySumAggregateOutputType = {
    priorityRank: number | null;
};
export type WaiverPriorityMinAggregateOutputType = {
    leagueId: string | null;
    teamId: string | null;
    priorityRank: number | null;
};
export type WaiverPriorityMaxAggregateOutputType = {
    leagueId: string | null;
    teamId: string | null;
    priorityRank: number | null;
};
export type WaiverPriorityCountAggregateOutputType = {
    leagueId: number;
    teamId: number;
    priorityRank: number;
    _all: number;
};
export type WaiverPriorityAvgAggregateInputType = {
    priorityRank?: true;
};
export type WaiverPrioritySumAggregateInputType = {
    priorityRank?: true;
};
export type WaiverPriorityMinAggregateInputType = {
    leagueId?: true;
    teamId?: true;
    priorityRank?: true;
};
export type WaiverPriorityMaxAggregateInputType = {
    leagueId?: true;
    teamId?: true;
    priorityRank?: true;
};
export type WaiverPriorityCountAggregateInputType = {
    leagueId?: true;
    teamId?: true;
    priorityRank?: true;
    _all?: true;
};
export type WaiverPriorityAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.WaiverPriorityWhereInput;
    orderBy?: Prisma.WaiverPriorityOrderByWithRelationInput | Prisma.WaiverPriorityOrderByWithRelationInput[];
    cursor?: Prisma.WaiverPriorityWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | WaiverPriorityCountAggregateInputType;
    _avg?: WaiverPriorityAvgAggregateInputType;
    _sum?: WaiverPrioritySumAggregateInputType;
    _min?: WaiverPriorityMinAggregateInputType;
    _max?: WaiverPriorityMaxAggregateInputType;
};
export type GetWaiverPriorityAggregateType<T extends WaiverPriorityAggregateArgs> = {
    [P in keyof T & keyof AggregateWaiverPriority]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateWaiverPriority[P]> : Prisma.GetScalarType<T[P], AggregateWaiverPriority[P]>;
};
export type WaiverPriorityGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.WaiverPriorityWhereInput;
    orderBy?: Prisma.WaiverPriorityOrderByWithAggregationInput | Prisma.WaiverPriorityOrderByWithAggregationInput[];
    by: Prisma.WaiverPriorityScalarFieldEnum[] | Prisma.WaiverPriorityScalarFieldEnum;
    having?: Prisma.WaiverPriorityScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: WaiverPriorityCountAggregateInputType | true;
    _avg?: WaiverPriorityAvgAggregateInputType;
    _sum?: WaiverPrioritySumAggregateInputType;
    _min?: WaiverPriorityMinAggregateInputType;
    _max?: WaiverPriorityMaxAggregateInputType;
};
export type WaiverPriorityGroupByOutputType = {
    leagueId: string;
    teamId: string;
    priorityRank: number | null;
    _count: WaiverPriorityCountAggregateOutputType | null;
    _avg: WaiverPriorityAvgAggregateOutputType | null;
    _sum: WaiverPrioritySumAggregateOutputType | null;
    _min: WaiverPriorityMinAggregateOutputType | null;
    _max: WaiverPriorityMaxAggregateOutputType | null;
};
type GetWaiverPriorityGroupByPayload<T extends WaiverPriorityGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<WaiverPriorityGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof WaiverPriorityGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], WaiverPriorityGroupByOutputType[P]> : Prisma.GetScalarType<T[P], WaiverPriorityGroupByOutputType[P]>;
}>>;
export type WaiverPriorityWhereInput = {
    AND?: Prisma.WaiverPriorityWhereInput | Prisma.WaiverPriorityWhereInput[];
    OR?: Prisma.WaiverPriorityWhereInput[];
    NOT?: Prisma.WaiverPriorityWhereInput | Prisma.WaiverPriorityWhereInput[];
    leagueId?: Prisma.UuidFilter<"WaiverPriority"> | string;
    teamId?: Prisma.UuidFilter<"WaiverPriority"> | string;
    priorityRank?: Prisma.IntNullableFilter<"WaiverPriority"> | number | null;
    team?: Prisma.XOR<Prisma.FantasyTeamScalarRelationFilter, Prisma.FantasyTeamWhereInput>;
};
export type WaiverPriorityOrderByWithRelationInput = {
    leagueId?: Prisma.SortOrder;
    teamId?: Prisma.SortOrder;
    priorityRank?: Prisma.SortOrderInput | Prisma.SortOrder;
    team?: Prisma.FantasyTeamOrderByWithRelationInput;
};
export type WaiverPriorityWhereUniqueInput = Prisma.AtLeast<{
    teamId?: string;
    leagueId_teamId?: Prisma.WaiverPriorityLeagueIdTeamIdCompoundUniqueInput;
    AND?: Prisma.WaiverPriorityWhereInput | Prisma.WaiverPriorityWhereInput[];
    OR?: Prisma.WaiverPriorityWhereInput[];
    NOT?: Prisma.WaiverPriorityWhereInput | Prisma.WaiverPriorityWhereInput[];
    leagueId?: Prisma.UuidFilter<"WaiverPriority"> | string;
    priorityRank?: Prisma.IntNullableFilter<"WaiverPriority"> | number | null;
    team?: Prisma.XOR<Prisma.FantasyTeamScalarRelationFilter, Prisma.FantasyTeamWhereInput>;
}, "leagueId_teamId" | "teamId">;
export type WaiverPriorityOrderByWithAggregationInput = {
    leagueId?: Prisma.SortOrder;
    teamId?: Prisma.SortOrder;
    priorityRank?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.WaiverPriorityCountOrderByAggregateInput;
    _avg?: Prisma.WaiverPriorityAvgOrderByAggregateInput;
    _max?: Prisma.WaiverPriorityMaxOrderByAggregateInput;
    _min?: Prisma.WaiverPriorityMinOrderByAggregateInput;
    _sum?: Prisma.WaiverPrioritySumOrderByAggregateInput;
};
export type WaiverPriorityScalarWhereWithAggregatesInput = {
    AND?: Prisma.WaiverPriorityScalarWhereWithAggregatesInput | Prisma.WaiverPriorityScalarWhereWithAggregatesInput[];
    OR?: Prisma.WaiverPriorityScalarWhereWithAggregatesInput[];
    NOT?: Prisma.WaiverPriorityScalarWhereWithAggregatesInput | Prisma.WaiverPriorityScalarWhereWithAggregatesInput[];
    leagueId?: Prisma.UuidWithAggregatesFilter<"WaiverPriority"> | string;
    teamId?: Prisma.UuidWithAggregatesFilter<"WaiverPriority"> | string;
    priorityRank?: Prisma.IntNullableWithAggregatesFilter<"WaiverPriority"> | number | null;
};
export type WaiverPriorityCreateInput = {
    leagueId: string;
    priorityRank?: number | null;
    team: Prisma.FantasyTeamCreateNestedOneWithoutWaiverPriorityInput;
};
export type WaiverPriorityUncheckedCreateInput = {
    leagueId: string;
    teamId: string;
    priorityRank?: number | null;
};
export type WaiverPriorityUpdateInput = {
    leagueId?: Prisma.StringFieldUpdateOperationsInput | string;
    priorityRank?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    team?: Prisma.FantasyTeamUpdateOneRequiredWithoutWaiverPriorityNestedInput;
};
export type WaiverPriorityUncheckedUpdateInput = {
    leagueId?: Prisma.StringFieldUpdateOperationsInput | string;
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    priorityRank?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type WaiverPriorityCreateManyInput = {
    leagueId: string;
    teamId: string;
    priorityRank?: number | null;
};
export type WaiverPriorityUpdateManyMutationInput = {
    leagueId?: Prisma.StringFieldUpdateOperationsInput | string;
    priorityRank?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type WaiverPriorityUncheckedUpdateManyInput = {
    leagueId?: Prisma.StringFieldUpdateOperationsInput | string;
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    priorityRank?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type WaiverPriorityNullableScalarRelationFilter = {
    is?: Prisma.WaiverPriorityWhereInput | null;
    isNot?: Prisma.WaiverPriorityWhereInput | null;
};
export type WaiverPriorityLeagueIdTeamIdCompoundUniqueInput = {
    leagueId: string;
    teamId: string;
};
export type WaiverPriorityCountOrderByAggregateInput = {
    leagueId?: Prisma.SortOrder;
    teamId?: Prisma.SortOrder;
    priorityRank?: Prisma.SortOrder;
};
export type WaiverPriorityAvgOrderByAggregateInput = {
    priorityRank?: Prisma.SortOrder;
};
export type WaiverPriorityMaxOrderByAggregateInput = {
    leagueId?: Prisma.SortOrder;
    teamId?: Prisma.SortOrder;
    priorityRank?: Prisma.SortOrder;
};
export type WaiverPriorityMinOrderByAggregateInput = {
    leagueId?: Prisma.SortOrder;
    teamId?: Prisma.SortOrder;
    priorityRank?: Prisma.SortOrder;
};
export type WaiverPrioritySumOrderByAggregateInput = {
    priorityRank?: Prisma.SortOrder;
};
export type WaiverPriorityCreateNestedOneWithoutTeamInput = {
    create?: Prisma.XOR<Prisma.WaiverPriorityCreateWithoutTeamInput, Prisma.WaiverPriorityUncheckedCreateWithoutTeamInput>;
    connectOrCreate?: Prisma.WaiverPriorityCreateOrConnectWithoutTeamInput;
    connect?: Prisma.WaiverPriorityWhereUniqueInput;
};
export type WaiverPriorityUncheckedCreateNestedOneWithoutTeamInput = {
    create?: Prisma.XOR<Prisma.WaiverPriorityCreateWithoutTeamInput, Prisma.WaiverPriorityUncheckedCreateWithoutTeamInput>;
    connectOrCreate?: Prisma.WaiverPriorityCreateOrConnectWithoutTeamInput;
    connect?: Prisma.WaiverPriorityWhereUniqueInput;
};
export type WaiverPriorityUpdateOneWithoutTeamNestedInput = {
    create?: Prisma.XOR<Prisma.WaiverPriorityCreateWithoutTeamInput, Prisma.WaiverPriorityUncheckedCreateWithoutTeamInput>;
    connectOrCreate?: Prisma.WaiverPriorityCreateOrConnectWithoutTeamInput;
    upsert?: Prisma.WaiverPriorityUpsertWithoutTeamInput;
    disconnect?: Prisma.WaiverPriorityWhereInput | boolean;
    delete?: Prisma.WaiverPriorityWhereInput | boolean;
    connect?: Prisma.WaiverPriorityWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.WaiverPriorityUpdateToOneWithWhereWithoutTeamInput, Prisma.WaiverPriorityUpdateWithoutTeamInput>, Prisma.WaiverPriorityUncheckedUpdateWithoutTeamInput>;
};
export type WaiverPriorityUncheckedUpdateOneWithoutTeamNestedInput = {
    create?: Prisma.XOR<Prisma.WaiverPriorityCreateWithoutTeamInput, Prisma.WaiverPriorityUncheckedCreateWithoutTeamInput>;
    connectOrCreate?: Prisma.WaiverPriorityCreateOrConnectWithoutTeamInput;
    upsert?: Prisma.WaiverPriorityUpsertWithoutTeamInput;
    disconnect?: Prisma.WaiverPriorityWhereInput | boolean;
    delete?: Prisma.WaiverPriorityWhereInput | boolean;
    connect?: Prisma.WaiverPriorityWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.WaiverPriorityUpdateToOneWithWhereWithoutTeamInput, Prisma.WaiverPriorityUpdateWithoutTeamInput>, Prisma.WaiverPriorityUncheckedUpdateWithoutTeamInput>;
};
export type WaiverPriorityCreateWithoutTeamInput = {
    leagueId: string;
    priorityRank?: number | null;
};
export type WaiverPriorityUncheckedCreateWithoutTeamInput = {
    leagueId: string;
    priorityRank?: number | null;
};
export type WaiverPriorityCreateOrConnectWithoutTeamInput = {
    where: Prisma.WaiverPriorityWhereUniqueInput;
    create: Prisma.XOR<Prisma.WaiverPriorityCreateWithoutTeamInput, Prisma.WaiverPriorityUncheckedCreateWithoutTeamInput>;
};
export type WaiverPriorityUpsertWithoutTeamInput = {
    update: Prisma.XOR<Prisma.WaiverPriorityUpdateWithoutTeamInput, Prisma.WaiverPriorityUncheckedUpdateWithoutTeamInput>;
    create: Prisma.XOR<Prisma.WaiverPriorityCreateWithoutTeamInput, Prisma.WaiverPriorityUncheckedCreateWithoutTeamInput>;
    where?: Prisma.WaiverPriorityWhereInput;
};
export type WaiverPriorityUpdateToOneWithWhereWithoutTeamInput = {
    where?: Prisma.WaiverPriorityWhereInput;
    data: Prisma.XOR<Prisma.WaiverPriorityUpdateWithoutTeamInput, Prisma.WaiverPriorityUncheckedUpdateWithoutTeamInput>;
};
export type WaiverPriorityUpdateWithoutTeamInput = {
    leagueId?: Prisma.StringFieldUpdateOperationsInput | string;
    priorityRank?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type WaiverPriorityUncheckedUpdateWithoutTeamInput = {
    leagueId?: Prisma.StringFieldUpdateOperationsInput | string;
    priorityRank?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type WaiverPrioritySelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    leagueId?: boolean;
    teamId?: boolean;
    priorityRank?: boolean;
    team?: boolean | Prisma.FantasyTeamDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["waiverPriority"]>;
export type WaiverPrioritySelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    leagueId?: boolean;
    teamId?: boolean;
    priorityRank?: boolean;
    team?: boolean | Prisma.FantasyTeamDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["waiverPriority"]>;
export type WaiverPrioritySelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    leagueId?: boolean;
    teamId?: boolean;
    priorityRank?: boolean;
    team?: boolean | Prisma.FantasyTeamDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["waiverPriority"]>;
export type WaiverPrioritySelectScalar = {
    leagueId?: boolean;
    teamId?: boolean;
    priorityRank?: boolean;
};
export type WaiverPriorityOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"leagueId" | "teamId" | "priorityRank", ExtArgs["result"]["waiverPriority"]>;
export type WaiverPriorityInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    team?: boolean | Prisma.FantasyTeamDefaultArgs<ExtArgs>;
};
export type WaiverPriorityIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    team?: boolean | Prisma.FantasyTeamDefaultArgs<ExtArgs>;
};
export type WaiverPriorityIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    team?: boolean | Prisma.FantasyTeamDefaultArgs<ExtArgs>;
};
export type $WaiverPriorityPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "WaiverPriority";
    objects: {
        team: Prisma.$FantasyTeamPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        leagueId: string;
        teamId: string;
        priorityRank: number | null;
    }, ExtArgs["result"]["waiverPriority"]>;
    composites: {};
};
export type WaiverPriorityGetPayload<S extends boolean | null | undefined | WaiverPriorityDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$WaiverPriorityPayload, S>;
export type WaiverPriorityCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<WaiverPriorityFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: WaiverPriorityCountAggregateInputType | true;
};
export interface WaiverPriorityDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['WaiverPriority'];
        meta: {
            name: 'WaiverPriority';
        };
    };
    findUnique<T extends WaiverPriorityFindUniqueArgs>(args: Prisma.SelectSubset<T, WaiverPriorityFindUniqueArgs<ExtArgs>>): Prisma.Prisma__WaiverPriorityClient<runtime.Types.Result.GetResult<Prisma.$WaiverPriorityPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends WaiverPriorityFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, WaiverPriorityFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__WaiverPriorityClient<runtime.Types.Result.GetResult<Prisma.$WaiverPriorityPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends WaiverPriorityFindFirstArgs>(args?: Prisma.SelectSubset<T, WaiverPriorityFindFirstArgs<ExtArgs>>): Prisma.Prisma__WaiverPriorityClient<runtime.Types.Result.GetResult<Prisma.$WaiverPriorityPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends WaiverPriorityFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, WaiverPriorityFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__WaiverPriorityClient<runtime.Types.Result.GetResult<Prisma.$WaiverPriorityPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends WaiverPriorityFindManyArgs>(args?: Prisma.SelectSubset<T, WaiverPriorityFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$WaiverPriorityPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends WaiverPriorityCreateArgs>(args: Prisma.SelectSubset<T, WaiverPriorityCreateArgs<ExtArgs>>): Prisma.Prisma__WaiverPriorityClient<runtime.Types.Result.GetResult<Prisma.$WaiverPriorityPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends WaiverPriorityCreateManyArgs>(args?: Prisma.SelectSubset<T, WaiverPriorityCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends WaiverPriorityCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, WaiverPriorityCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$WaiverPriorityPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends WaiverPriorityDeleteArgs>(args: Prisma.SelectSubset<T, WaiverPriorityDeleteArgs<ExtArgs>>): Prisma.Prisma__WaiverPriorityClient<runtime.Types.Result.GetResult<Prisma.$WaiverPriorityPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends WaiverPriorityUpdateArgs>(args: Prisma.SelectSubset<T, WaiverPriorityUpdateArgs<ExtArgs>>): Prisma.Prisma__WaiverPriorityClient<runtime.Types.Result.GetResult<Prisma.$WaiverPriorityPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends WaiverPriorityDeleteManyArgs>(args?: Prisma.SelectSubset<T, WaiverPriorityDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends WaiverPriorityUpdateManyArgs>(args: Prisma.SelectSubset<T, WaiverPriorityUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends WaiverPriorityUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, WaiverPriorityUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$WaiverPriorityPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends WaiverPriorityUpsertArgs>(args: Prisma.SelectSubset<T, WaiverPriorityUpsertArgs<ExtArgs>>): Prisma.Prisma__WaiverPriorityClient<runtime.Types.Result.GetResult<Prisma.$WaiverPriorityPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends WaiverPriorityCountArgs>(args?: Prisma.Subset<T, WaiverPriorityCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], WaiverPriorityCountAggregateOutputType> : number>;
    aggregate<T extends WaiverPriorityAggregateArgs>(args: Prisma.Subset<T, WaiverPriorityAggregateArgs>): Prisma.PrismaPromise<GetWaiverPriorityAggregateType<T>>;
    groupBy<T extends WaiverPriorityGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: WaiverPriorityGroupByArgs['orderBy'];
    } : {
        orderBy?: WaiverPriorityGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, WaiverPriorityGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWaiverPriorityGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: WaiverPriorityFieldRefs;
}
export interface Prisma__WaiverPriorityClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    team<T extends Prisma.FantasyTeamDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FantasyTeamDefaultArgs<ExtArgs>>): Prisma.Prisma__FantasyTeamClient<runtime.Types.Result.GetResult<Prisma.$FantasyTeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface WaiverPriorityFieldRefs {
    readonly leagueId: Prisma.FieldRef<"WaiverPriority", 'String'>;
    readonly teamId: Prisma.FieldRef<"WaiverPriority", 'String'>;
    readonly priorityRank: Prisma.FieldRef<"WaiverPriority", 'Int'>;
}
export type WaiverPriorityFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WaiverPrioritySelect<ExtArgs> | null;
    omit?: Prisma.WaiverPriorityOmit<ExtArgs> | null;
    include?: Prisma.WaiverPriorityInclude<ExtArgs> | null;
    where: Prisma.WaiverPriorityWhereUniqueInput;
};
export type WaiverPriorityFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WaiverPrioritySelect<ExtArgs> | null;
    omit?: Prisma.WaiverPriorityOmit<ExtArgs> | null;
    include?: Prisma.WaiverPriorityInclude<ExtArgs> | null;
    where: Prisma.WaiverPriorityWhereUniqueInput;
};
export type WaiverPriorityFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WaiverPrioritySelect<ExtArgs> | null;
    omit?: Prisma.WaiverPriorityOmit<ExtArgs> | null;
    include?: Prisma.WaiverPriorityInclude<ExtArgs> | null;
    where?: Prisma.WaiverPriorityWhereInput;
    orderBy?: Prisma.WaiverPriorityOrderByWithRelationInput | Prisma.WaiverPriorityOrderByWithRelationInput[];
    cursor?: Prisma.WaiverPriorityWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.WaiverPriorityScalarFieldEnum | Prisma.WaiverPriorityScalarFieldEnum[];
};
export type WaiverPriorityFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WaiverPrioritySelect<ExtArgs> | null;
    omit?: Prisma.WaiverPriorityOmit<ExtArgs> | null;
    include?: Prisma.WaiverPriorityInclude<ExtArgs> | null;
    where?: Prisma.WaiverPriorityWhereInput;
    orderBy?: Prisma.WaiverPriorityOrderByWithRelationInput | Prisma.WaiverPriorityOrderByWithRelationInput[];
    cursor?: Prisma.WaiverPriorityWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.WaiverPriorityScalarFieldEnum | Prisma.WaiverPriorityScalarFieldEnum[];
};
export type WaiverPriorityFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WaiverPrioritySelect<ExtArgs> | null;
    omit?: Prisma.WaiverPriorityOmit<ExtArgs> | null;
    include?: Prisma.WaiverPriorityInclude<ExtArgs> | null;
    where?: Prisma.WaiverPriorityWhereInput;
    orderBy?: Prisma.WaiverPriorityOrderByWithRelationInput | Prisma.WaiverPriorityOrderByWithRelationInput[];
    cursor?: Prisma.WaiverPriorityWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.WaiverPriorityScalarFieldEnum | Prisma.WaiverPriorityScalarFieldEnum[];
};
export type WaiverPriorityCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WaiverPrioritySelect<ExtArgs> | null;
    omit?: Prisma.WaiverPriorityOmit<ExtArgs> | null;
    include?: Prisma.WaiverPriorityInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.WaiverPriorityCreateInput, Prisma.WaiverPriorityUncheckedCreateInput>;
};
export type WaiverPriorityCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.WaiverPriorityCreateManyInput | Prisma.WaiverPriorityCreateManyInput[];
    skipDuplicates?: boolean;
};
export type WaiverPriorityCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WaiverPrioritySelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.WaiverPriorityOmit<ExtArgs> | null;
    data: Prisma.WaiverPriorityCreateManyInput | Prisma.WaiverPriorityCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.WaiverPriorityIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type WaiverPriorityUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WaiverPrioritySelect<ExtArgs> | null;
    omit?: Prisma.WaiverPriorityOmit<ExtArgs> | null;
    include?: Prisma.WaiverPriorityInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.WaiverPriorityUpdateInput, Prisma.WaiverPriorityUncheckedUpdateInput>;
    where: Prisma.WaiverPriorityWhereUniqueInput;
};
export type WaiverPriorityUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.WaiverPriorityUpdateManyMutationInput, Prisma.WaiverPriorityUncheckedUpdateManyInput>;
    where?: Prisma.WaiverPriorityWhereInput;
    limit?: number;
};
export type WaiverPriorityUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WaiverPrioritySelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.WaiverPriorityOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.WaiverPriorityUpdateManyMutationInput, Prisma.WaiverPriorityUncheckedUpdateManyInput>;
    where?: Prisma.WaiverPriorityWhereInput;
    limit?: number;
    include?: Prisma.WaiverPriorityIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type WaiverPriorityUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WaiverPrioritySelect<ExtArgs> | null;
    omit?: Prisma.WaiverPriorityOmit<ExtArgs> | null;
    include?: Prisma.WaiverPriorityInclude<ExtArgs> | null;
    where: Prisma.WaiverPriorityWhereUniqueInput;
    create: Prisma.XOR<Prisma.WaiverPriorityCreateInput, Prisma.WaiverPriorityUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.WaiverPriorityUpdateInput, Prisma.WaiverPriorityUncheckedUpdateInput>;
};
export type WaiverPriorityDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WaiverPrioritySelect<ExtArgs> | null;
    omit?: Prisma.WaiverPriorityOmit<ExtArgs> | null;
    include?: Prisma.WaiverPriorityInclude<ExtArgs> | null;
    where: Prisma.WaiverPriorityWhereUniqueInput;
};
export type WaiverPriorityDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.WaiverPriorityWhereInput;
    limit?: number;
};
export type WaiverPriorityDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WaiverPrioritySelect<ExtArgs> | null;
    omit?: Prisma.WaiverPriorityOmit<ExtArgs> | null;
    include?: Prisma.WaiverPriorityInclude<ExtArgs> | null;
};
export {};
