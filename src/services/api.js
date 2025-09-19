import { getData, storeData } from '../utils';
import { BASE_URL, TOKEN_URL, CLIENT_ID, SECRET } from '../config';


class ApiClient {
    constructor(clientId, clientSecret) {
        this.clientId = clientId;
        this.clientSecret = clientSecret;
    }

    async get(endpoint, params) {
        const token = await this.getToken();
        const url = new URL(endpoint, BASE_URL);
        if (params) {
            url.search = new URLSearchParams(params).toString();
        }

        const headers = {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
        };

        return this.request(url.toString(), { headers });
    }

    async request(url, options) {
        try {
            const response = await fetch(url, options);
            const data = await response.json();

            if (!response.ok) {
                const error =
                    (data && data.errors && data.errors[0] && data.errors[0].detail) ||
                    response.statusText;
                throw new Error(error);
            }

            return data;
        } catch (error) {
            console.error("API request error:", error);
            throw error;
        }
    }

    async getToken() {
        let tokenData = await this.fetchNewToken();
        return tokenData.access_token;
    }

    async fetchNewToken() {
        const params = new URLSearchParams({
            grant_type: "client_credentials",
            client_id: this.clientId,
            client_secret: this.clientSecret,
        });

        const response = await fetch(TOKEN_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
            },
            body: params.toString(),
        });

        if (!response.ok) {
            throw new Error("Failed to fetch new token");
        }

        return await response.json();
    }
}


const apiClient = new ApiClient(CLIENT_ID, SECRET);


export const getHoroscope = async (sign) => {
    const today = new Date().toISOString().split('T')[0];
    const cacheKey = `horoscope_${sign}_${today}`;

    try {
        const cachedData = await getData(cacheKey);
        if (cachedData) {
            return cachedData;
        }

        const date = new Date().toISOString().split(".")[0] + "+05:30";
        const response = await apiClient.get("daily", { sign, datetime: date });

        await storeData(cacheKey, response.data);

        return response.data;

    } catch (error) {
        console.error(error);
        return null;
    }
};
