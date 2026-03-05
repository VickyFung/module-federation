
    export type RemoteKeys = 'mf_app1/sum';
    type PackageType<T> = T extends 'mf_app1/sum' ? typeof import('mf_app1/sum') :any;