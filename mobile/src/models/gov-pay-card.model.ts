export interface GovPayCardModel {
    /**
     * @type {string}
     * @memberof GovPayCardModel
     */
    icon: string 

    /**
     * @type {string}
     * @memberof GovPayCardModel
     */
    title: string;

    /**
     * @type {string}
     * @memberof GovPayCardModel
     */
    description: string

     /**
     * @type {boolean}
     * @memberof GovPayCardModel
     */
     isSideBySide?: boolean

       /**
     * @type {GovPayCardModel}
     * @memberof GovPayCardModel
     */
     list?:GovPayCardModel[]
}