import Docxtemplater from 'docxtemplater';
import { saveAs } from 'file-saver';
import PizZip from 'pizzip';
import PizZipUtils from 'pizzip/utils/index.js';

export function generateDocument(templateUrl: string, data: any) {
    loadFile(templateUrl, (error: any, content: any) => {
        if (error) {
            throw error;
        }
        const zip = new PizZip(content);
        const doc = new Docxtemplater(zip, {
            paragraphLoop: true,
            linebreaks: true,
        });
        doc.setData(data);
        try {
            doc.render();
        } catch (error) {
            throw error;
        }
        const blob = doc.getZip().generate({
            type: 'blob',
            mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        });

        const documentName =
            data['firstName'] && data['lastName']
                ? `${data['firstName']} ${data['lastName']}_Contract.docx`
                : 'Contract.docx';

        saveAs(blob, documentName);
    });
}

const loadFile = (url: string, callback: any) => {
    PizZipUtils.getBinaryContent(url, callback);
};
