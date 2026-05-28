
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL

import Invitation from '../../../components/invitations';
import SidebarComp from '../../../components/sidebarComp';

import { cookies } from 'next/headers';


export default async function InvitationServerComp({params}) {
    const {id} = await params;
    const cookieStore = await cookies();
    const token = cookieStore.get('access_token')?.value;

    

    const initialData = await fetch(`${API_BASE_URL}/invitations/mine/with-details`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'x-token':token
        },
        cache: 'no-store'
      }).then(res => res.json()).then(data => {
        if(data.ok){
            return data.msg
        }else return []
        }).catch(err => console.error(err));

      return (<SidebarComp>
                <Invitation initialInvitattions={initialData}/>
            </SidebarComp>);
}

