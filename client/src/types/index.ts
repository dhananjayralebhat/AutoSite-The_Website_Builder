export interface User{
    id: string;
    email: string;
    fullName?: string;
    imageUrl?: string;
    name?: string;
    image?: string;
}

export interface Message{
    id: string;
    role: any;
    content: string;
    timestamp: string;
}

export interface Version{
    id: string;
    code: string;
    timestamp: string;
}

export interface Project{
    id: string;
    initial_prompt: string;
    current_code: string;
    createdAt: string;
    name?: string;
    updatedAt: string;
    userId: string;
    user?: User;
    isPublished?: boolean;
    versionId?: string;
    conversation: Message[];
    versions: Version[];
    current_version_index: string;
}