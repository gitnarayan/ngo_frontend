'use client'

import React, { useEffect, useState } from 'react'
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem
} from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { useDispatch, useSelector } from 'react-redux'
import { createRole } from '@/store/features/auth-slice'
import { updateEmployee } from "@/store/features/users-slice"
import { useToast } from '@/hooks/use-toast'
import { getDistrict, getStates } from '@/store/features/Common-slice'

export default function CreateRole({
  defaultRole,
  isEdit = false,
  editData = null,
  onSuccess = () => {}
}) {
  const dispatch = useDispatch()
  const { toast } = useToast()

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const currentUser = typeof window !== "undefined"
    ? JSON.parse(localStorage.getItem("user") || "{}")
    : {}

  const currentUserRole = currentUser?.role || ""

  const allRoles = [
    { value: 'projectManager', label: 'Project Manager' },
    { value: 'coordinator', label: 'Coordinator' },
    { value: 'finance', label: 'Finance' },
    { value: 'hr', label: 'HR' },
    { value: 'employee', label: 'Employee' },
    { value: 'operator', label: 'Operator' }
  ]

  const filteredRoles =
    currentUserRole === 'hr'
      ? allRoles.filter(r => r.value === 'employee')
      : allRoles

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    svitechId: '',
    role: defaultRole || ''
  })

  const [selectedStateCode, setSelectedStateCode] = useState('')
  const [selectedStateName, setSelectedStateName] = useState('')
  const [selectedDistrictName, setSelectedDistrictName] = useState('')
  const [statesList, setStatesList] = useState([])

  const district = useSelector((state) => state.CommonSlice.district)
  const states = useSelector((state) => state.CommonSlice.states)

  useEffect(() => {
    dispatch(getStates())
  }, [dispatch])

  useEffect(() => {
    setStatesList(states?.data?.states || [])
  }, [states])

  useEffect(() => {
    if (selectedStateCode) {
      dispatch(getDistrict(selectedStateCode))
    }
  }, [selectedStateCode, dispatch])

  useEffect(() => {
    if (isEdit && editData) {
      setFormData({
        name: editData.name || '',
        email: editData.email || '',
        svitechId: editData.svitechId || '',
        role: editData.role || '',
        password: ''
      })

      setSelectedStateName(editData.state || '')
      setSelectedDistrictName(editData.district || '')
    }
  }, [isEdit, editData])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setError('')
  }

  const handleRoleChange = (value) => {
    setFormData({ ...formData, role: value })
  }

  const handleStateChange = (code) => {
    const stateObj = statesList.find(
      (s) => String(s.stateCode) === String(code)
    )

    setSelectedStateCode(code)
    setSelectedStateName(stateObj?.state || '')
    setSelectedDistrictName('')
  }

  const handleDistrictChange = (value) => {
    setSelectedDistrictName(value)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    const submitData = {
      ...formData,
      state: selectedStateName,
      district: selectedDistrictName
    }

    try {
      let res

      if (isEdit && editData) {

        res = await dispatch(
          updateEmployee({
            id: editData._id || editData.id,
            data: submitData
          })
        ).unwrap()

        toast({
          variant: 'success',
          description: res?.message || 'Employee updated successfully'
        })

        onSuccess?.()

      } else {

        res = await dispatch(createRole(submitData)).unwrap()

        toast({
          variant: 'success',
          description: res?.message || 'Employee created successfully'
        })

        setFormData({
          email: '',
          password: '',
          name: '',
          svitechId: '',
          role: defaultRole || ''
        })

        setSelectedStateCode('')
        setSelectedStateName('')
        setSelectedDistrictName('')

        onSuccess?.()
      }

    } catch (err) {
      const msg = err?.message || 'Something went wrong'
      setError(msg)

      toast({
        variant: 'destructive',
        description: msg
      })

    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card>
      <CardContent>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <Label>Name</Label>
            <Input name="name" value={formData.name} onChange={handleChange} />
          </div>

          <div>
            <Label>Email</Label>
            <Input name="email" value={formData.email} onChange={handleChange} />
          </div>

          <div>
            <Label>Svitech Id</Label>
            <Input name="svitechId" value={formData.svitechId} onChange={handleChange} />
          </div>

          {!isEdit && (
            <div>
              <Label>Password</Label>
              <Input name="password" type="password" value={formData.password} onChange={handleChange} />
            </div>
          )}

          <div>
            <Label>Role</Label>
            <Select value={formData.role} onValueChange={handleRoleChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                {filteredRoles.map((r) => (
                  <SelectItem key={r.value} value={r.value}>
                    {r.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>State</Label>
            <Select value={selectedStateCode} onValueChange={handleStateChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select state" />
              </SelectTrigger>
              <SelectContent>
                {statesList.map((s) => (
                  <SelectItem key={s.stateCode} value={String(s.stateCode)}>
                    {s.state}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>District</Label>
            <Select
              value={selectedDistrictName}
              onValueChange={handleDistrictChange}
              disabled={!selectedStateCode}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select district" />
              </SelectTrigger>
              <SelectContent>
                {district?.data?.districts?.map((d) => (
                  <SelectItem key={d._id} value={d.districtName}>
                    {d.districtName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <Button disabled={isLoading} className="w-full">
            {isEdit ? "Update Employee" : "Create Employee"}
          </Button>

        </form>

      </CardContent>
    </Card>
  )
}