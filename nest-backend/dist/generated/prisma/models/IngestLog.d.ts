import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type IngestLogModel = runtime.Types.Result.DefaultSelection<Prisma.$IngestLogPayload>;
export type AggregateIngestLog = {
    _count: IngestLogCountAggregateOutputType | null;
    _avg: IngestLogAvgAggregateOutputType | null;
    _sum: IngestLogSumAggregateOutputType | null;
    _min: IngestLogMinAggregateOutputType | null;
    _max: IngestLogMaxAggregateOutputType | null;
};
export type IngestLogAvgAggregateOutputType = {
    rowsProcessed: number | null;
};
export type IngestLogSumAggregateOutputType = {
    rowsProcessed: number | null;
};
export type IngestLogMinAggregateOutputType = {
    id: string | null;
    source: string | null;
    startedAt: Date | null;
    finishedAt: Date | null;
    status: string | null;
    rowsProcessed: number | null;
    error: string | null;
};
export type IngestLogMaxAggregateOutputType = {
    id: string | null;
    source: string | null;
    startedAt: Date | null;
    finishedAt: Date | null;
    status: string | null;
    rowsProcessed: number | null;
    error: string | null;
};
export type IngestLogCountAggregateOutputType = {
    id: number;
    source: number;
    startedAt: number;
    finishedAt: number;
    status: number;
    rowsProcessed: number;
    error: number;
    _all: number;
};
export type IngestLogAvgAggregateInputType = {
    rowsProcessed?: true;
};
export type IngestLogSumAggregateInputType = {
    rowsProcessed?: true;
};
export type IngestLogMinAggregateInputType = {
    id?: true;
    source?: true;
    startedAt?: true;
    finishedAt?: true;
    status?: true;
    rowsProcessed?: true;
    error?: true;
};
export type IngestLogMaxAggregateInputType = {
    id?: true;
    source?: true;
    startedAt?: true;
    finishedAt?: true;
    status?: true;
    rowsProcessed?: true;
    error?: true;
};
export type IngestLogCountAggregateInputType = {
    id?: true;
    source?: true;
    startedAt?: true;
    finishedAt?: true;
    status?: true;
    rowsProcessed?: true;
    error?: true;
    _all?: true;
};
export type IngestLogAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.IngestLogWhereInput;
    orderBy?: Prisma.IngestLogOrderByWithRelationInput | Prisma.IngestLogOrderByWithRelationInput[];
    cursor?: Prisma.IngestLogWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | IngestLogCountAggregateInputType;
    _avg?: IngestLogAvgAggregateInputType;
    _sum?: IngestLogSumAggregateInputType;
    _min?: IngestLogMinAggregateInputType;
    _max?: IngestLogMaxAggregateInputType;
};
export type GetIngestLogAggregateType<T extends IngestLogAggregateArgs> = {
    [P in keyof T & keyof AggregateIngestLog]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateIngestLog[P]> : Prisma.GetScalarType<T[P], AggregateIngestLog[P]>;
};
export type IngestLogGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.IngestLogWhereInput;
    orderBy?: Prisma.IngestLogOrderByWithAggregationInput | Prisma.IngestLogOrderByWithAggregationInput[];
    by: Prisma.IngestLogScalarFieldEnum[] | Prisma.IngestLogScalarFieldEnum;
    having?: Prisma.IngestLogScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: IngestLogCountAggregateInputType | true;
    _avg?: IngestLogAvgAggregateInputType;
    _sum?: IngestLogSumAggregateInputType;
    _min?: IngestLogMinAggregateInputType;
    _max?: IngestLogMaxAggregateInputType;
};
export type IngestLogGroupByOutputType = {
    id: string;
    source: string | null;
    startedAt: Date | null;
    finishedAt: Date | null;
    status: string | null;
    rowsProcessed: number | null;
    error: string | null;
    _count: IngestLogCountAggregateOutputType | null;
    _avg: IngestLogAvgAggregateOutputType | null;
    _sum: IngestLogSumAggregateOutputType | null;
    _min: IngestLogMinAggregateOutputType | null;
    _max: IngestLogMaxAggregateOutputType | null;
};
type GetIngestLogGroupByPayload<T extends IngestLogGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<IngestLogGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof IngestLogGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], IngestLogGroupByOutputType[P]> : Prisma.GetScalarType<T[P], IngestLogGroupByOutputType[P]>;
}>>;
export type IngestLogWhereInput = {
    AND?: Prisma.IngestLogWhereInput | Prisma.IngestLogWhereInput[];
    OR?: Prisma.IngestLogWhereInput[];
    NOT?: Prisma.IngestLogWhereInput | Prisma.IngestLogWhereInput[];
    id?: Prisma.UuidFilter<"IngestLog"> | string;
    source?: Prisma.StringNullableFilter<"IngestLog"> | string | null;
    startedAt?: Prisma.DateTimeNullableFilter<"IngestLog"> | Date | string | null;
    finishedAt?: Prisma.DateTimeNullableFilter<"IngestLog"> | Date | string | null;
    status?: Prisma.StringNullableFilter<"IngestLog"> | string | null;
    rowsProcessed?: Prisma.IntNullableFilter<"IngestLog"> | number | null;
    error?: Prisma.StringNullableFilter<"IngestLog"> | string | null;
};
export type IngestLogOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    source?: Prisma.SortOrderInput | Prisma.SortOrder;
    startedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    finishedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrderInput | Prisma.SortOrder;
    rowsProcessed?: Prisma.SortOrderInput | Prisma.SortOrder;
    error?: Prisma.SortOrderInput | Prisma.SortOrder;
};
export type IngestLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.IngestLogWhereInput | Prisma.IngestLogWhereInput[];
    OR?: Prisma.IngestLogWhereInput[];
    NOT?: Prisma.IngestLogWhereInput | Prisma.IngestLogWhereInput[];
    source?: Prisma.StringNullableFilter<"IngestLog"> | string | null;
    startedAt?: Prisma.DateTimeNullableFilter<"IngestLog"> | Date | string | null;
    finishedAt?: Prisma.DateTimeNullableFilter<"IngestLog"> | Date | string | null;
    status?: Prisma.StringNullableFilter<"IngestLog"> | string | null;
    rowsProcessed?: Prisma.IntNullableFilter<"IngestLog"> | number | null;
    error?: Prisma.StringNullableFilter<"IngestLog"> | string | null;
}, "id">;
export type IngestLogOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    source?: Prisma.SortOrderInput | Prisma.SortOrder;
    startedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    finishedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrderInput | Prisma.SortOrder;
    rowsProcessed?: Prisma.SortOrderInput | Prisma.SortOrder;
    error?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.IngestLogCountOrderByAggregateInput;
    _avg?: Prisma.IngestLogAvgOrderByAggregateInput;
    _max?: Prisma.IngestLogMaxOrderByAggregateInput;
    _min?: Prisma.IngestLogMinOrderByAggregateInput;
    _sum?: Prisma.IngestLogSumOrderByAggregateInput;
};
export type IngestLogScalarWhereWithAggregatesInput = {
    AND?: Prisma.IngestLogScalarWhereWithAggregatesInput | Prisma.IngestLogScalarWhereWithAggregatesInput[];
    OR?: Prisma.IngestLogScalarWhereWithAggregatesInput[];
    NOT?: Prisma.IngestLogScalarWhereWithAggregatesInput | Prisma.IngestLogScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"IngestLog"> | string;
    source?: Prisma.StringNullableWithAggregatesFilter<"IngestLog"> | string | null;
    startedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"IngestLog"> | Date | string | null;
    finishedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"IngestLog"> | Date | string | null;
    status?: Prisma.StringNullableWithAggregatesFilter<"IngestLog"> | string | null;
    rowsProcessed?: Prisma.IntNullableWithAggregatesFilter<"IngestLog"> | number | null;
    error?: Prisma.StringNullableWithAggregatesFilter<"IngestLog"> | string | null;
};
export type IngestLogCreateInput = {
    id?: string;
    source?: string | null;
    startedAt?: Date | string | null;
    finishedAt?: Date | string | null;
    status?: string | null;
    rowsProcessed?: number | null;
    error?: string | null;
};
export type IngestLogUncheckedCreateInput = {
    id?: string;
    source?: string | null;
    startedAt?: Date | string | null;
    finishedAt?: Date | string | null;
    status?: string | null;
    rowsProcessed?: number | null;
    error?: string | null;
};
export type IngestLogUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    source?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    finishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rowsProcessed?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    error?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type IngestLogUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    source?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    finishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rowsProcessed?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    error?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type IngestLogCreateManyInput = {
    id?: string;
    source?: string | null;
    startedAt?: Date | string | null;
    finishedAt?: Date | string | null;
    status?: string | null;
    rowsProcessed?: number | null;
    error?: string | null;
};
export type IngestLogUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    source?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    finishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rowsProcessed?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    error?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type IngestLogUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    source?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    finishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rowsProcessed?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    error?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type IngestLogCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    finishedAt?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    rowsProcessed?: Prisma.SortOrder;
    error?: Prisma.SortOrder;
};
export type IngestLogAvgOrderByAggregateInput = {
    rowsProcessed?: Prisma.SortOrder;
};
export type IngestLogMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    finishedAt?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    rowsProcessed?: Prisma.SortOrder;
    error?: Prisma.SortOrder;
};
export type IngestLogMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    finishedAt?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    rowsProcessed?: Prisma.SortOrder;
    error?: Prisma.SortOrder;
};
export type IngestLogSumOrderByAggregateInput = {
    rowsProcessed?: Prisma.SortOrder;
};
export type IngestLogSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    source?: boolean;
    startedAt?: boolean;
    finishedAt?: boolean;
    status?: boolean;
    rowsProcessed?: boolean;
    error?: boolean;
}, ExtArgs["result"]["ingestLog"]>;
export type IngestLogSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    source?: boolean;
    startedAt?: boolean;
    finishedAt?: boolean;
    status?: boolean;
    rowsProcessed?: boolean;
    error?: boolean;
}, ExtArgs["result"]["ingestLog"]>;
export type IngestLogSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    source?: boolean;
    startedAt?: boolean;
    finishedAt?: boolean;
    status?: boolean;
    rowsProcessed?: boolean;
    error?: boolean;
}, ExtArgs["result"]["ingestLog"]>;
export type IngestLogSelectScalar = {
    id?: boolean;
    source?: boolean;
    startedAt?: boolean;
    finishedAt?: boolean;
    status?: boolean;
    rowsProcessed?: boolean;
    error?: boolean;
};
export type IngestLogOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "source" | "startedAt" | "finishedAt" | "status" | "rowsProcessed" | "error", ExtArgs["result"]["ingestLog"]>;
export type $IngestLogPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "IngestLog";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        source: string | null;
        startedAt: Date | null;
        finishedAt: Date | null;
        status: string | null;
        rowsProcessed: number | null;
        error: string | null;
    }, ExtArgs["result"]["ingestLog"]>;
    composites: {};
};
export type IngestLogGetPayload<S extends boolean | null | undefined | IngestLogDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$IngestLogPayload, S>;
export type IngestLogCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<IngestLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: IngestLogCountAggregateInputType | true;
};
export interface IngestLogDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['IngestLog'];
        meta: {
            name: 'IngestLog';
        };
    };
    findUnique<T extends IngestLogFindUniqueArgs>(args: Prisma.SelectSubset<T, IngestLogFindUniqueArgs<ExtArgs>>): Prisma.Prisma__IngestLogClient<runtime.Types.Result.GetResult<Prisma.$IngestLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends IngestLogFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, IngestLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__IngestLogClient<runtime.Types.Result.GetResult<Prisma.$IngestLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends IngestLogFindFirstArgs>(args?: Prisma.SelectSubset<T, IngestLogFindFirstArgs<ExtArgs>>): Prisma.Prisma__IngestLogClient<runtime.Types.Result.GetResult<Prisma.$IngestLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends IngestLogFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, IngestLogFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__IngestLogClient<runtime.Types.Result.GetResult<Prisma.$IngestLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends IngestLogFindManyArgs>(args?: Prisma.SelectSubset<T, IngestLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$IngestLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends IngestLogCreateArgs>(args: Prisma.SelectSubset<T, IngestLogCreateArgs<ExtArgs>>): Prisma.Prisma__IngestLogClient<runtime.Types.Result.GetResult<Prisma.$IngestLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends IngestLogCreateManyArgs>(args?: Prisma.SelectSubset<T, IngestLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends IngestLogCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, IngestLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$IngestLogPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends IngestLogDeleteArgs>(args: Prisma.SelectSubset<T, IngestLogDeleteArgs<ExtArgs>>): Prisma.Prisma__IngestLogClient<runtime.Types.Result.GetResult<Prisma.$IngestLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends IngestLogUpdateArgs>(args: Prisma.SelectSubset<T, IngestLogUpdateArgs<ExtArgs>>): Prisma.Prisma__IngestLogClient<runtime.Types.Result.GetResult<Prisma.$IngestLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends IngestLogDeleteManyArgs>(args?: Prisma.SelectSubset<T, IngestLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends IngestLogUpdateManyArgs>(args: Prisma.SelectSubset<T, IngestLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends IngestLogUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, IngestLogUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$IngestLogPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends IngestLogUpsertArgs>(args: Prisma.SelectSubset<T, IngestLogUpsertArgs<ExtArgs>>): Prisma.Prisma__IngestLogClient<runtime.Types.Result.GetResult<Prisma.$IngestLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends IngestLogCountArgs>(args?: Prisma.Subset<T, IngestLogCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], IngestLogCountAggregateOutputType> : number>;
    aggregate<T extends IngestLogAggregateArgs>(args: Prisma.Subset<T, IngestLogAggregateArgs>): Prisma.PrismaPromise<GetIngestLogAggregateType<T>>;
    groupBy<T extends IngestLogGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: IngestLogGroupByArgs['orderBy'];
    } : {
        orderBy?: IngestLogGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, IngestLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetIngestLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: IngestLogFieldRefs;
}
export interface Prisma__IngestLogClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface IngestLogFieldRefs {
    readonly id: Prisma.FieldRef<"IngestLog", 'String'>;
    readonly source: Prisma.FieldRef<"IngestLog", 'String'>;
    readonly startedAt: Prisma.FieldRef<"IngestLog", 'DateTime'>;
    readonly finishedAt: Prisma.FieldRef<"IngestLog", 'DateTime'>;
    readonly status: Prisma.FieldRef<"IngestLog", 'String'>;
    readonly rowsProcessed: Prisma.FieldRef<"IngestLog", 'Int'>;
    readonly error: Prisma.FieldRef<"IngestLog", 'String'>;
}
export type IngestLogFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.IngestLogSelect<ExtArgs> | null;
    omit?: Prisma.IngestLogOmit<ExtArgs> | null;
    where: Prisma.IngestLogWhereUniqueInput;
};
export type IngestLogFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.IngestLogSelect<ExtArgs> | null;
    omit?: Prisma.IngestLogOmit<ExtArgs> | null;
    where: Prisma.IngestLogWhereUniqueInput;
};
export type IngestLogFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.IngestLogSelect<ExtArgs> | null;
    omit?: Prisma.IngestLogOmit<ExtArgs> | null;
    where?: Prisma.IngestLogWhereInput;
    orderBy?: Prisma.IngestLogOrderByWithRelationInput | Prisma.IngestLogOrderByWithRelationInput[];
    cursor?: Prisma.IngestLogWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.IngestLogScalarFieldEnum | Prisma.IngestLogScalarFieldEnum[];
};
export type IngestLogFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.IngestLogSelect<ExtArgs> | null;
    omit?: Prisma.IngestLogOmit<ExtArgs> | null;
    where?: Prisma.IngestLogWhereInput;
    orderBy?: Prisma.IngestLogOrderByWithRelationInput | Prisma.IngestLogOrderByWithRelationInput[];
    cursor?: Prisma.IngestLogWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.IngestLogScalarFieldEnum | Prisma.IngestLogScalarFieldEnum[];
};
export type IngestLogFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.IngestLogSelect<ExtArgs> | null;
    omit?: Prisma.IngestLogOmit<ExtArgs> | null;
    where?: Prisma.IngestLogWhereInput;
    orderBy?: Prisma.IngestLogOrderByWithRelationInput | Prisma.IngestLogOrderByWithRelationInput[];
    cursor?: Prisma.IngestLogWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.IngestLogScalarFieldEnum | Prisma.IngestLogScalarFieldEnum[];
};
export type IngestLogCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.IngestLogSelect<ExtArgs> | null;
    omit?: Prisma.IngestLogOmit<ExtArgs> | null;
    data?: Prisma.XOR<Prisma.IngestLogCreateInput, Prisma.IngestLogUncheckedCreateInput>;
};
export type IngestLogCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.IngestLogCreateManyInput | Prisma.IngestLogCreateManyInput[];
    skipDuplicates?: boolean;
};
export type IngestLogCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.IngestLogSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.IngestLogOmit<ExtArgs> | null;
    data: Prisma.IngestLogCreateManyInput | Prisma.IngestLogCreateManyInput[];
    skipDuplicates?: boolean;
};
export type IngestLogUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.IngestLogSelect<ExtArgs> | null;
    omit?: Prisma.IngestLogOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.IngestLogUpdateInput, Prisma.IngestLogUncheckedUpdateInput>;
    where: Prisma.IngestLogWhereUniqueInput;
};
export type IngestLogUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.IngestLogUpdateManyMutationInput, Prisma.IngestLogUncheckedUpdateManyInput>;
    where?: Prisma.IngestLogWhereInput;
    limit?: number;
};
export type IngestLogUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.IngestLogSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.IngestLogOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.IngestLogUpdateManyMutationInput, Prisma.IngestLogUncheckedUpdateManyInput>;
    where?: Prisma.IngestLogWhereInput;
    limit?: number;
};
export type IngestLogUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.IngestLogSelect<ExtArgs> | null;
    omit?: Prisma.IngestLogOmit<ExtArgs> | null;
    where: Prisma.IngestLogWhereUniqueInput;
    create: Prisma.XOR<Prisma.IngestLogCreateInput, Prisma.IngestLogUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.IngestLogUpdateInput, Prisma.IngestLogUncheckedUpdateInput>;
};
export type IngestLogDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.IngestLogSelect<ExtArgs> | null;
    omit?: Prisma.IngestLogOmit<ExtArgs> | null;
    where: Prisma.IngestLogWhereUniqueInput;
};
export type IngestLogDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.IngestLogWhereInput;
    limit?: number;
};
export type IngestLogDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.IngestLogSelect<ExtArgs> | null;
    omit?: Prisma.IngestLogOmit<ExtArgs> | null;
};
export {};
