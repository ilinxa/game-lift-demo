import StreamComponent from './StreamComponent';
import '@aws-amplify/ui-react/styles.css';
import { Amplify } from 'aws-amplify';
import { Authenticator } from '@aws-amplify/ui-react';

Amplify.configure({
    Auth: {
        Cognito: {
            // example: 'us-west-2_CmhpQV4GR'
            userPoolId: 'us-west-2_wZc4Vc16m',
            // example: '5b9h9bmmmva3ig1trmq5n90orm'
            userPoolClientId: '4ol875v4dknhqkhuqv4b735cvb'
        }
    },
    API: {
        REST: {
            'demo-api': {
                // example: 'https://2ki03xizx7.execute-api.us-west-2.amazonaws.com/prod'
                // ensure the endpoint has no trailing slash '/' at the end
                endpoint: 'https://64b5zjn68e.execute-api.us-west-2.amazonaws.com/prod'
            }
        }
    }
});


function App() {
    return (
        <Authenticator hideSignUp={true} loginMechanisms={['email']}>
            {({ signOut, user }) => (
                <StreamComponent signOut={signOut} user={user}></StreamComponent>
            )}
        </Authenticator>
    );
}

export default App;
