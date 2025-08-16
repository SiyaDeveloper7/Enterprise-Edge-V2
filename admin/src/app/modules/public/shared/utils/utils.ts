export const extractDomain=(url: string):string => {
    try {
        const parsedUrl = new URL(url);
        if(parsedUrl.hostname.startsWith('www.')){
            return parsedUrl.hostname.substring(4,parsedUrl.hostname.length);
        }
        return parsedUrl.hostname;
    } catch (error) {
        return;
    }
}