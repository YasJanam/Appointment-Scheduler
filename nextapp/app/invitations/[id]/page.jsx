
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL

import Invitation from '../../../components/invitations';
import SidebarComp from '../../../components/sidebarComp';

import { cookies } from 'next/headers';


export default async function InvitationServerComp({params}) {
    const {id} = await params;
    const cookieStore = await cookies();
    const token = cookieStore.get('access_token')?.value;

    

    const initialData = await fetch(`${API_BASE_URL}/invitations?receiver_id=${id}`, {
        method: 'GET',
        headers: {
          //'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        cache: 'no-store'
      }).then(res => res.json()).catch(err => console.error(err));

      return (<SidebarComp>
                <Invitation initialInvitattions={initialData}/>
            </SidebarComp>);
}

