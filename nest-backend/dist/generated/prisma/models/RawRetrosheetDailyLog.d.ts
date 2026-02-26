import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type RawRetrosheetDailyLogModel = runtime.Types.Result.DefaultSelection<Prisma.$RawRetrosheetDailyLogPayload>;
export type AggregateRawRetrosheetDailyLog = {
    _count: RawRetrosheetDailyLogCountAggregateOutputType | null;
    _avg: RawRetrosheetDailyLogAvgAggregateOutputType | null;
    _sum: RawRetrosheetDailyLogSumAggregateOutputType | null;
    _min: RawRetrosheetDailyLogMinAggregateOutputType | null;
    _max: RawRetrosheetDailyLogMaxAggregateOutputType | null;
};
export type RawRetrosheetDailyLogAvgAggregateOutputType = {
    id: number | null;
    season: number | null;
};
export type RawRetrosheetDailyLogSumAggregateOutputType = {
    id: bigint | null;
    season: number | null;
};
export type RawRetrosheetDailyLogMinAggregateOutputType = {
    id: bigint | null;
    season: number | null;
};
export type RawRetrosheetDailyLogMaxAggregateOutputType = {
    id: bigint | null;
    season: number | null;
};
export type RawRetrosheetDailyLogCountAggregateOutputType = {
    id: number;
    rawJson: number;
    season: number;
    _all: number;
};
export type RawRetrosheetDailyLogAvgAggregateInputType = {
    id?: true;
    season?: true;
};
export type RawRetrosheetDailyLogSumAggregateInputType = {
    id?: true;
    season?: true;
};
export type RawRetrosheetDailyLogMinAggregateInputType = {
    id?: true;
    season?: true;
};
export type RawRetrosheetDailyLogMaxAggregateInputType = {
    id?: true;
    season?: true;
};
export type RawRetrosheetDailyLogCountAggregateInputType = {
    id?: true;
    rawJson?: true;
    season?: true;
    _all?: true;
};
export type RawRetrosheetDailyLogAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RawRetrosheetDailyLogWhereInput;
    orderBy?: Prisma.RawRetrosheetDailyLogOrderByWithRelationInput | Prisma.RawRetrosheetDailyLogOrderByWithRelationInput[];
    cursor?: Prisma.RawRetrosheetDailyLogWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | RawRetrosheetDailyLogCountAggregateInputType;
    _avg?: RawRetrosheetDailyLogAvgAggregateInputType;
    _sum?: RawRetrosheetDailyLogSumAggregateInputType;
    _min?: RawRetrosheetDailyLogMinAggregateInputType;
    _max?: RawRetrosheetDailyLogMaxAggregateInputType;
};
export type GetRawRetrosheetDailyLogAggregateType<T extends RawRetrosheetDailyLogAggregateArgs> = {
    [P in keyof T & keyof AggregateRawRetrosheetDailyLog]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateRawRetrosheetDailyLog[P]> : Prisma.GetScalarType<T[P], AggregateRawRetrosheetDailyLog[P]>;
};
export type RawRetrosheetDailyLogGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RawRetrosheetDailyLogWhereInput;
    orderBy?: Prisma.RawRetrosheetDailyLogOrderByWithAggregationInput | Prisma.RawRetrosheetDailyLogOrderByWithAggregationInput[];
    by: Prisma.RawRetrosheetDailyLogScalarFieldEnum[] | Prisma.RawRetrosheetDailyLogScalarFieldEnum;
    having?: Prisma.RawRetrosheetDailyLogScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: RawRetrosheetDailyLogCountAggregateInputType | true;
    _avg?: RawRetrosheetDailyLogAvgAggregateInputType;
    _sum?: RawRetrosheetDailyLogSumAggregateInputType;
    _min?: RawRetrosheetDailyLogMinAggregateInputType;
    _max?: RawRetrosheetDailyLogMaxAggregateInputType;
};
export type RawRetrosheetDailyLogGroupByOutputType = {
    id: bigint;
    rawJson: runtime.JsonValue | null;
    season: number | null;
    _count: RawRetrosheetDailyLogCountAggregateOutputType | null;
    _avg: RawRetrosheetDailyLogAvgAggregateOutputType | null;
    _sum: RawRetrosheetDailyLogSumAggregateOutputType | null;
    _min: RawRetrosheetDailyLogMinAggregateOutputType | null;
    _max: RawRetrosheetDailyLogMaxAggregateOutputType | null;
};
type GetRawRetrosheetDailyLogGroupByPayload<T extends RawRetrosheetDailyLogGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<RawRetrosheetDailyLogGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof RawRetrosheetDailyLogGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], RawRetrosheetDailyLogGroupByOutputType[P]> : Prisma.GetScalarType<T[P], RawRetrosheetDailyLogGroupByOutputType[P]>;
}>>;
export type RawRetrosheetDailyLogWhereInput = {
    AND?: Prisma.RawRetrosheetDailyLogWhereInput | Prisma.RawRetrosheetDailyLogWhereInput[];
    OR?: Prisma.RawRetrosheetDailyLogWhereInput[];
    NOT?: Prisma.RawRetrosheetDailyLogWhereInput | Prisma.RawRetrosheetDailyLogWhereInput[];
    id?: Prisma.BigIntFilter<"RawRetrosheetDailyLog"> | bigint | number;
    rawJson?: Prisma.JsonNullableFilter<"RawRetrosheetDailyLog">;
    season?: Prisma.IntNullableFilter<"RawRetrosheetDailyLog"> | number | null;
};
export type RawRetrosheetDailyLogOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    rawJson?: Prisma.SortOrderInput | Prisma.SortOrder;
    season?: Prisma.SortOrderInput | Prisma.SortOrder;
};
export type RawRetrosheetDailyLogWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number;
    AND?: Prisma.RawRetrosheetDailyLogWhereInput | Prisma.RawRetrosheetDailyLogWhereInput[];
    OR?: Prisma.RawRetrosheetDailyLogWhereInput[];
    NOT?: Prisma.RawRetrosheetDailyLogWhereInput | Prisma.RawRetrosheetDailyLogWhereInput[];
    rawJson?: Prisma.JsonNullableFilter<"RawRetrosheetDailyLog">;
    season?: Prisma.IntNullableFilter<"RawRetrosheetDailyLog"> | number | null;
}, "id">;
export type RawRetrosheetDailyLogOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    rawJson?: Prisma.SortOrderInput | Prisma.SortOrder;
    season?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.RawRetrosheetDailyLogCountOrderByAggregateInput;
    _avg?: Prisma.RawRetrosheetDailyLogAvgOrderByAggregateInput;
    _max?: Prisma.RawRetrosheetDailyLogMaxOrderByAggregateInput;
    _min?: Prisma.RawRetrosheetDailyLogMinOrderByAggregateInput;
    _sum?: Prisma.RawRetrosheetDailyLogSumOrderByAggregateInput;
};
export type RawRetrosheetDailyLogScalarWhereWithAggregatesInput = {
    AND?: Prisma.RawRetrosheetDailyLogScalarWhereWithAggregatesInput | Prisma.RawRetrosheetDailyLogScalarWhereWithAggregatesInput[];
    OR?: Prisma.RawRetrosheetDailyLogScalarWhereWithAggregatesInput[];
    NOT?: Prisma.RawRetrosheetDailyLogScalarWhereWithAggregatesInput | Prisma.RawRetrosheetDailyLogScalarWhereWithAggregatesInput[];
    id?: Prisma.BigIntWithAggregatesFilter<"RawRetrosheetDailyLog"> | bigint | number;
    rawJson?: Prisma.JsonNullableWithAggregatesFilter<"RawRetrosheetDailyLog">;
    season?: Prisma.IntNullableWithAggregatesFilter<"RawRetrosheetDailyLog"> | number | null;
};
export type RawRetrosheetDailyLogCreateInput = {
    id?: bigint | number;
    rawJson?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    season?: number | null;
};
export type RawRetrosheetDailyLogUncheckedCreateInput = {
    id?: bigint | number;
    rawJson?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    season?: number | null;
};
export type RawRetrosheetDailyLogUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    rawJson?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type RawRetrosheetDailyLogUncheckedUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    rawJson?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type RawRetrosheetDailyLogCreateManyInput = {
    id?: bigint | number;
    rawJson?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    season?: number | null;
};
export type RawRetrosheetDailyLogUpdateManyMutationInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    rawJson?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type RawRetrosheetDailyLogUncheckedUpdateManyInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    rawJson?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    season?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type RawRetrosheetDailyLogCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    rawJson?: Prisma.SortOrder;
    season?: Prisma.SortOrder;
};
export type RawRetrosheetDailyLogAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    season?: Prisma.SortOrder;
};
export type RawRetrosheetDailyLogMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    season?: Prisma.SortOrder;
};
export type RawRetrosheetDailyLogMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    season?: Prisma.SortOrder;
};
export type RawRetrosheetDailyLogSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    season?: Prisma.SortOrder;
};
export type RawRetrosheetDailyLogSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    rawJson?: boolean;
    season?: boolean;
}, ExtArgs["result"]["rawRetrosheetDailyLog"]>;
export type RawRetrosheetDailyLogSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    rawJson?: boolean;
    season?: boolean;
}, ExtArgs["result"]["rawRetrosheetDailyLog"]>;
export type RawRetrosheetDailyLogSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    rawJson?: boolean;
    season?: boolean;
}, ExtArgs["result"]["rawRetrosheetDailyLog"]>;
export type RawRetrosheetDailyLogSelectScalar = {
    id?: boolean;
    rawJson?: boolean;
    season?: boolean;
};
export type RawRetrosheetDailyLogOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "rawJson" | "season", ExtArgs["result"]["rawRetrosheetDailyLog"]>;
export type $RawRetrosheetDailyLogPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "RawRetrosheetDailyLog";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: bigint;
        rawJson: runtime.JsonValue | null;
        season: number | null;
    }, ExtArgs["result"]["rawRetrosheetDailyLog"]>;
    composites: {};
};
export type RawRetrosheetDailyLogGetPayload<S extends boolean | null | undefined | RawRetrosheetDailyLogDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$RawRetrosheetDailyLogPayload, S>;
export type RawRetrosheetDailyLogCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<RawRetrosheetDailyLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: RawRetrosheetDailyLogCountAggregateInputType | true;
};
export interface RawRetrosheetDailyLogDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['RawRetrosheetDailyLog'];
        meta: {
            name: 'RawRetrosheetDailyLog';
        };
    };
    findUnique<T extends RawRetrosheetDailyLogFindUniqueArgs>(args: Prisma.SelectSubset<T, RawRetrosheetDailyLogFindUniqueArgs<ExtArgs>>): Prisma.Prisma__RawRetrosheetDailyLogClient<runtime.Types.Result.GetResult<Prisma.$RawRetrosheetDailyLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends RawRetrosheetDailyLogFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, RawRetrosheetDailyLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__RawRetrosheetDailyLogClient<runtime.Types.Result.GetResult<Prisma.$RawRetrosheetDailyLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends RawRetrosheetDailyLogFindFirstArgs>(args?: Prisma.SelectSubset<T, RawRetrosheetDailyLogFindFirstArgs<ExtArgs>>): Prisma.Prisma__RawRetrosheetDailyLogClient<runtime.Types.Result.GetResult<Prisma.$RawRetrosheetDailyLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends RawRetrosheetDailyLogFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, RawRetrosheetDailyLogFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__RawRetrosheetDailyLogClient<runtime.Types.Result.GetResult<Prisma.$RawRetrosheetDailyLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends RawRetrosheetDailyLogFindManyArgs>(args?: Prisma.SelectSubset<T, RawRetrosheetDailyLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RawRetrosheetDailyLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends RawRetrosheetDailyLogCreateArgs>(args: Prisma.SelectSubset<T, RawRetrosheetDailyLogCreateArgs<ExtArgs>>): Prisma.Prisma__RawRetrosheetDailyLogClient<runtime.Types.Result.GetResult<Prisma.$RawRetrosheetDailyLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends RawRetrosheetDailyLogCreateManyArgs>(args?: Prisma.SelectSubset<T, RawRetrosheetDailyLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends RawRetrosheetDailyLogCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, RawRetrosheetDailyLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RawRetrosheetDailyLogPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends RawRetrosheetDailyLogDeleteArgs>(args: Prisma.SelectSubset<T, RawRetrosheetDailyLogDeleteArgs<ExtArgs>>): Prisma.Prisma__RawRetrosheetDailyLogClient<runtime.Types.Result.GetResult<Prisma.$RawRetrosheetDailyLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends RawRetrosheetDailyLogUpdateArgs>(args: Prisma.SelectSubset<T, RawRetrosheetDailyLogUpdateArgs<ExtArgs>>): Prisma.Prisma__RawRetrosheetDailyLogClient<runtime.Types.Result.GetResult<Prisma.$RawRetrosheetDailyLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends RawRetrosheetDailyLogDeleteManyArgs>(args?: Prisma.SelectSubset<T, RawRetrosheetDailyLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends RawRetrosheetDailyLogUpdateManyArgs>(args: Prisma.SelectSubset<T, RawRetrosheetDailyLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends RawRetrosheetDailyLogUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, RawRetrosheetDailyLogUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RawRetrosheetDailyLogPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends RawRetrosheetDailyLogUpsertArgs>(args: Prisma.SelectSubset<T, RawRetrosheetDailyLogUpsertArgs<ExtArgs>>): Prisma.Prisma__RawRetrosheetDailyLogClient<runtime.Types.Result.GetResult<Prisma.$RawRetrosheetDailyLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends RawRetrosheetDailyLogCountArgs>(args?: Prisma.Subset<T, RawRetrosheetDailyLogCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], RawRetrosheetDailyLogCountAggregateOutputType> : number>;
    aggregate<T extends RawRetrosheetDailyLogAggregateArgs>(args: Prisma.Subset<T, RawRetrosheetDailyLogAggregateArgs>): Prisma.PrismaPromise<GetRawRetrosheetDailyLogAggregateType<T>>;
    groupBy<T extends RawRetrosheetDailyLogGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: RawRetrosheetDailyLogGroupByArgs['orderBy'];
    } : {
        orderBy?: RawRetrosheetDailyLogGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, RawRetrosheetDailyLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRawRetrosheetDailyLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: RawRetrosheetDailyLogFieldRefs;
}
export interface Prisma__RawRetrosheetDailyLogClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface RawRetrosheetDailyLogFieldRefs {
    readonly id: Prisma.FieldRef<"RawRetrosheetDailyLog", 'BigInt'>;
    readonly rawJson: Prisma.FieldRef<"RawRetrosheetDailyLog", 'Json'>;
    readonly season: Prisma.FieldRef<"RawRetrosheetDailyLog", 'Int'>;
}
export type RawRetrosheetDailyLogFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RawRetrosheetDailyLogSelect<ExtArgs> | null;
    omit?: Prisma.RawRetrosheetDailyLogOmit<ExtArgs> | null;
    where: Prisma.RawRetrosheetDailyLogWhereUniqueInput;
};
export type RawRetrosheetDailyLogFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RawRetrosheetDailyLogSelect<ExtArgs> | null;
    omit?: Prisma.RawRetrosheetDailyLogOmit<ExtArgs> | null;
    where: Prisma.RawRetrosheetDailyLogWhereUniqueInput;
};
export type RawRetrosheetDailyLogFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RawRetrosheetDailyLogSelect<ExtArgs> | null;
    omit?: Prisma.RawRetrosheetDailyLogOmit<ExtArgs> | null;
    where?: Prisma.RawRetrosheetDailyLogWhereInput;
    orderBy?: Prisma.RawRetrosheetDailyLogOrderByWithRelationInput | Prisma.RawRetrosheetDailyLogOrderByWithRelationInput[];
    cursor?: Prisma.RawRetrosheetDailyLogWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RawRetrosheetDailyLogScalarFieldEnum | Prisma.RawRetrosheetDailyLogScalarFieldEnum[];
};
export type RawRetrosheetDailyLogFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RawRetrosheetDailyLogSelect<ExtArgs> | null;
    omit?: Prisma.RawRetrosheetDailyLogOmit<ExtArgs> | null;
    where?: Prisma.RawRetrosheetDailyLogWhereInput;
    orderBy?: Prisma.RawRetrosheetDailyLogOrderByWithRelationInput | Prisma.RawRetrosheetDailyLogOrderByWithRelationInput[];
    cursor?: Prisma.RawRetrosheetDailyLogWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RawRetrosheetDailyLogScalarFieldEnum | Prisma.RawRetrosheetDailyLogScalarFieldEnum[];
};
export type RawRetrosheetDailyLogFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RawRetrosheetDailyLogSelect<ExtArgs> | null;
    omit?: Prisma.RawRetrosheetDailyLogOmit<ExtArgs> | null;
    where?: Prisma.RawRetrosheetDailyLogWhereInput;
    orderBy?: Prisma.RawRetrosheetDailyLogOrderByWithRelationInput | Prisma.RawRetrosheetDailyLogOrderByWithRelationInput[];
    cursor?: Prisma.RawRetrosheetDailyLogWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RawRetrosheetDailyLogScalarFieldEnum | Prisma.RawRetrosheetDailyLogScalarFieldEnum[];
};
export type RawRetrosheetDailyLogCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RawRetrosheetDailyLogSelect<ExtArgs> | null;
    omit?: Prisma.RawRetrosheetDailyLogOmit<ExtArgs> | null;
    data?: Prisma.XOR<Prisma.RawRetrosheetDailyLogCreateInput, Prisma.RawRetrosheetDailyLogUncheckedCreateInput>;
};
export type RawRetrosheetDailyLogCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.RawRetrosheetDailyLogCreateManyInput | Prisma.RawRetrosheetDailyLogCreateManyInput[];
    skipDuplicates?: boolean;
};
export type RawRetrosheetDailyLogCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RawRetrosheetDailyLogSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.RawRetrosheetDailyLogOmit<ExtArgs> | null;
    data: Prisma.RawRetrosheetDailyLogCreateManyInput | Prisma.RawRetrosheetDailyLogCreateManyInput[];
    skipDuplicates?: boolean;
};
export type RawRetrosheetDailyLogUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RawRetrosheetDailyLogSelect<ExtArgs> | null;
    omit?: Prisma.RawRetrosheetDailyLogOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.RawRetrosheetDailyLogUpdateInput, Prisma.RawRetrosheetDailyLogUncheckedUpdateInput>;
    where: Prisma.RawRetrosheetDailyLogWhereUniqueInput;
};
export type RawRetrosheetDailyLogUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.RawRetrosheetDailyLogUpdateManyMutationInput, Prisma.RawRetrosheetDailyLogUncheckedUpdateManyInput>;
    where?: Prisma.RawRetrosheetDailyLogWhereInput;
    limit?: number;
};
export type RawRetrosheetDailyLogUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RawRetrosheetDailyLogSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.RawRetrosheetDailyLogOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.RawRetrosheetDailyLogUpdateManyMutationInput, Prisma.RawRetrosheetDailyLogUncheckedUpdateManyInput>;
    where?: Prisma.RawRetrosheetDailyLogWhereInput;
    limit?: number;
};
export type RawRetrosheetDailyLogUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RawRetrosheetDailyLogSelect<ExtArgs> | null;
    omit?: Prisma.RawRetrosheetDailyLogOmit<ExtArgs> | null;
    where: Prisma.RawRetrosheetDailyLogWhereUniqueInput;
    create: Prisma.XOR<Prisma.RawRetrosheetDailyLogCreateInput, Prisma.RawRetrosheetDailyLogUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.RawRetrosheetDailyLogUpdateInput, Prisma.RawRetrosheetDailyLogUncheckedUpdateInput>;
};
export type RawRetrosheetDailyLogDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RawRetrosheetDailyLogSelect<ExtArgs> | null;
    omit?: Prisma.RawRetrosheetDailyLogOmit<ExtArgs> | null;
    where: Prisma.RawRetrosheetDailyLogWhereUniqueInput;
};
export type RawRetrosheetDailyLogDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RawRetrosheetDailyLogWhereInput;
    limit?: number;
};
export type RawRetrosheetDailyLogDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RawRetrosheetDailyLogSelect<ExtArgs> | null;
    omit?: Prisma.RawRetrosheetDailyLogOmit<ExtArgs> | null;
};
export {};
