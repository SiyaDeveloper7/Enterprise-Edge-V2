/**
 * displayed on the e-services screen, on the icons
 */
export interface EServiceModel {
    /**
     * @type {string}
     * @memberof EServiceModel
     */
    icon: string | 'human-child' | 'crop-portrait' | 'account-cowboy-hat' | 'scale-balance' | 'compass-rose';

    /**
     * @type {string}
     * @memberof EServiceModel
     */
    title: string;

    /**
     * @type {string}
     * @memberof FirstLevel
     */
    subCategories: FirstLevel[];
}

/**
 * displayed upon clicking on an e-service/icon
 */
export interface FirstLevel {
    /**
     * @type {string}
     * @memberof FirstLevel
     */
    name: string;

    /**
     * @type {string}
     * @memberof LastLevel
     */
    subs: LastLevel[];
}

/**
 * displayed on the last level, the one to redirect to an external link
 */
export interface LastLevel {
    /**
     * @type {string}
     * @memberof LastLevel
     */
    name: string;

    /**
     * @type {string}
     * @memberof LastLevel
     */
    url: string;

    /**
     * @type {boolean}
     * @memberof LastLevel
     */
    canApply?: boolean

    /**
     * @type {number}
     * @memberof LastLevel
     */
    price?: number
}