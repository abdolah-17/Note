export type Note = {
    id: string;
    UserId: string;
    title: string;
    content: string;
    summary: string;
    createdAt: Date;
    updatedAt: Date;
}
 
export type createNote = {
    title: string;
    content: string;
}

