import { Injectable } from '@angular/core';
import { interval } from 'rxjs';


export class CacheDataModel<T> {
    data: T;
    expirationTime?: number;
    totalCount?: number;
}

/**
 * Service used to "Cache" data
 * Made Generic to cache any type of data(typed or not)
 */
@Injectable({
    providedIn: 'root',
})
export class CacheService<T> {
    private cache: Map<string, CacheDataModel<T>> = new Map<string, CacheDataModel<T>>();

    constructor() {
        interval(60 * 2000).subscribe(() => this.clearExpiredCache()); // check expired cache every 2 minutes
    }
    get = (key: string): CacheDataModel<T> | undefined => {
        return this.cache.get(key);
    };

    set = (key: string, data: T, expirationTimeInMinutes?: number, totalCount?: number): void => {
        const expirationTime: number = expirationTimeInMinutes ? Date.now() + expirationTimeInMinutes * 60 * 1000: 0;
        this.cache.set(key, { data, expirationTime, totalCount: totalCount > 0 ? totalCount: null });
    };

    delete = (key: string): void => {
        this.cache.delete(key);
    };

    has = (key: string): boolean => {
        return this.cache.has(key);
    }

    clear = (): void => {
        this.cache.clear();
    }

    private clearExpiredCache = (): void => {
        const now: number = Date.now();
        this.cache.forEach((entry, key): void => {
            if (entry.expirationTime > 0 && entry.expirationTime <= now) {
                this.cache.delete(key);
            }
        });
    };
}
