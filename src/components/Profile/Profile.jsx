import React, { use } from 'react';
import { AuthContext } from '../../context/AuthContext';

const Profile = () => {
    const {user} = use(AuthContext);
    return (
        <div className='text-center py-4'>
            <h2>This is Your Profile</h2>
            <h2>Email : {user.email}</h2>
        </div>
    );
};

export default Profile;