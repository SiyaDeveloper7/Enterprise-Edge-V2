//get document type from document url
export function getDocumentType(documentUrl: string) {
    console.log(documentUrl)
    const dotIndex = documentUrl.lastIndexOf('.');
    let fileType = '';
    for (let idx = dotIndex + 1; idx < documentUrl.length; idx++) {
        fileType += documentUrl[idx];
    }
    const finalFileType = caterForExistingFiles(fileType);
    return finalFileType;
}

/**
 * Caters for files (PDF) uploaded before 30/01/2023
 * From this date, a new formatting of S3 file/image url was introduced
 * Which helped for image and pdf viewing on provider portal
 * @param fileType
 * @return finalFileType
 */
function caterForExistingFiles(fileType: string) {
    let expectedFileTypes = ['pdf', 'jpeg', 'png'];
    let finalFileType = expectedFileTypes.includes(fileType) ? fileType : 'pdf';
    return finalFileType;
}
