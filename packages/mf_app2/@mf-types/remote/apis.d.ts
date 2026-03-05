
    export type RemoteKeys = 'remote/sum';
    type PackageType<T> = T extends 'remote/sum' ? typeof import('remote/sum') :any;