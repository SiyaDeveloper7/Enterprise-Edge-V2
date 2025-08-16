export interface HandlePaymentModel {
    /**
     * @type {string}
     * @memberof  HandlePaymentModel
     */
    amount: string ;

    /**
     * @type {number}
     * @memberof  HandlePaymentModel
     */
    name: number

    /**
     * @type {string}
     * @memberof  HandlePaymentModel
     * any string that will make it unique
     */
    reference: string;

      /**
     * @type {string}
     * @memberof  HandlePaymentModel
     */
      email: string;

     /**
     * @type {string}
     * @memberof  HandlePaymentModel
     * This is the name of item being paid for.
     */
     itemName: string;
}
