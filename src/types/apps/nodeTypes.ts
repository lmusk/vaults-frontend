export type NodeRowType = {
    plan: string
    on_demand: number | string
    id: string
    provider?: string
}

export type createNodeTmpParams = {
    node_template: NodeRowType,
    pagenation: {
        page: number
        pageSize: number
    }
}