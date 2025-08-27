import React from 'react'
import { User } from '../menu/page'
import SideBar from '../components/SideBar';
import Profile from '../components/Profile';

interface DashboardProps{
    user:User;
}

const Dashboard = ({user}:DashboardProps) => {
  return (
    <div>
      <SideBar user={user}/>
      <Profile user={user}/>
    </div>
  )
}

export default Dashboard
