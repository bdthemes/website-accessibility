// The input and the text area straight from their files: antd's Input index
// also attaches Search, Password, OTP and Group, which WapInput never offered.
import Input from 'antd/es/input/Input';
import TextArea from 'antd/es/input/TextArea';

const WapInput = ({...props}) => {
    return (
        <Input {...props} />
    )
}

WapInput.TextArea = TextArea;

export default WapInput;
