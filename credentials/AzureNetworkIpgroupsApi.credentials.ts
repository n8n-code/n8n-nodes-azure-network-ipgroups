import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureNetworkIpgroupsApi implements ICredentialType {
        name = 'N8nDevAzureNetworkIpgroupsApi';

        displayName = 'Azure Network Ipgroups API';

        icon: Icon = { light: 'file:../nodes/AzureNetworkIpgroups/azure-network-ipgroups.png', dark: 'file:../nodes/AzureNetworkIpgroups/azure-network-ipgroups.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Network Ipgroups API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
