export type PropertyType = {
    id:number,
    "property-name": string, 
    "location": string,
    "property-type": string,
    beds: number,
    baths: number,
    area: number,
    price: number,
    status: string,
    image:string
}

export type ChildrenType = {
    children: React.ReactNode
}
