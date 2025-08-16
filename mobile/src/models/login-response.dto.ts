import { Employee } from './employee.model';

export interface LoginResponse {
    /**
     *
     * @type {string}
     * @memberof LoginResponse
     */
    'accessToken': string;
    /**
     *
     * @type {string}
     * @memberof LoginResponse
     */
    'id': string;
    /**
     *
     * @type {string}
     * @memberof LoginResponse
     */
    'firstName': string;
    /**
     *
     * @type {string}
     * @memberof LoginResponse
     */
    'lastName': string;
    /**
     *
     * @type {string}
     * @memberof LoginResponse
     */
    'role': string;
    /**
     *
     * @type {string}
     * @memberof LoginResponse
     */
    'username': string;
    /**
     *
     * @type {Employee}
     * @memberof LoginResponse
     */
    'profile': Employee;
}