import React from 'react'
import ProjectAssign from '../../../../components/Admin/ProjectAssign/ProjectAssign'

export default async function Page({ params }) {

  const { id } = await params   // ✅ Important

  console.log("Project Assign ID:", id)

  return <ProjectAssign id={id} />
}
