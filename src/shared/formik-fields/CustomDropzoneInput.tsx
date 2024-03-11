import { useDropzone } from 'react-dropzone';
import { FormHelperText, InputLabel } from '@mui/material';
import { LuUpload } from 'react-icons/lu';
import { IoMdClose } from "react-icons/io";
import { Document, Page, pdfjs } from 'react-pdf/dist/esm/entry.webpack';

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;

const CustomDropzoneInput = ({ field, form: { touched, errors }, ...props }) => {
    const { onChange, preview, label } = props
    const { getRootProps, getInputProps } = useDropzone({
        onDrop: (acceptedFiles) => onChange(acceptedFiles[0])
    });

    const error = Boolean(touched[field.name] && errors[field.name]);

    const handleRemoveImg = (e) =>{
        props.onRemoveImg(e)
    }

    return (
        <>
            <InputLabel htmlFor='label'>{label}</InputLabel>
            <div className={`input-field-upload ${error && "error-red-border"} ${preview ? 'uploded' : ''}`}>
                <div {...getRootProps()} className="upload-lable">
                    {!preview ? (
                        <div>
                            <div className="file-upload-icon">
                                <LuUpload />
                            </div>
                        </div>
                    ) : (
                        <div className="form-upload-img">
                            {preview && (preview.type === "application/pdf" || preview.toString().includes("pdf")) ? (
                                <Document file={preview} style={{ width: '100px', height: '100px', overflow: 'hidden' }}>
                                    <Page pageNumber={1} style={{ height: '200px' }} />
                                </Document>
                            ) : (
                                <>
                                    <img src={preview} alt="Preview" />
                                    <div className='close-icon' onClick={(e)=> handleRemoveImg(e)}><IoMdClose /></div>
                                </>
                            )}
                        </div>
                    )}
                    <input id={label} {...getInputProps()} style={{ display: 'none' }} />
                </div>
                {error && (
                    <FormHelperText error className='text-xl-center'>{errors[field.name]}</FormHelperText>
                )}
            </div>
        </>
    );
};

export default CustomDropzoneInput;
