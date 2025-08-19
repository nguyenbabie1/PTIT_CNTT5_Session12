import {formatName, user} from '../ts/formatName';

const FormatName = () => {
    return ( 
        <div>
            <p>Họ và tên: {formatName(user)}</p>
        </div>
     );
}

export default FormatName;