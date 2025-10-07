import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useAuth } from '../context/AuthContext'
import { User, Mail, Phone, MapPin, Edit, Save, X } from 'lucide-react'
import toast from 'react-hot-toast'

const Profile = () => {
  const { user, updateProfile, changePassword } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [isChangingPassword, setIsChangingPassword] = useState(false)

  const {
    register: registerProfile,
    handleSubmit: handleProfileSubmit,
    formState: { errors: profileErrors },
    reset: resetProfile
  } = useForm({
    defaultValues: {
      name: user?.name || '',
      phone: user?.phone || '',
      address: {
        street: user?.address?.street || '',
        city: user?.address?.city || '',
        state: user?.address?.state || '',
        zipCode: user?.address?.zipCode || '',
        country: user?.address?.country || ''
      }
    }
  })

  const {
    register: registerPassword,
    handleSubmit: handlePasswordSubmit,
    formState: { errors: passwordErrors },
    reset: resetPassword
  } = useForm()

  const onProfileSubmit = async (data) => {
    try {
      await updateProfile(data)
      toast.success('Profile updated successfully!')
      setIsEditing(false)
    } catch (error) {
      toast.error('Failed to update profile')
    }
  }

  const onPasswordSubmit = async (data) => {
    try {
      await changePassword(data)
      toast.success('Password changed successfully!')
      setIsChangingPassword(false)
      resetPassword()
    } catch (error) {
      toast.error('Failed to change password')
    }
  }

  const handleEdit = () => {
    setIsEditing(true)
    resetProfile()
  }

  const handleCancel = () => {
    setIsEditing(false)
    resetProfile()
  }

  const handlePasswordCancel = () => {
    setIsChangingPassword(false)
    resetPassword()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white shadow rounded-lg">
          {/* Header */}
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-gray-900">Profile Settings</h1>
              {!isEditing && (
                <button
                  onClick={handleEdit}
                  className="btn btn-outline btn-sm flex items-center"
                >
                  <Edit className="h-4 w-4 mr-1" />
                  Edit Profile
                </button>
              )}
            </div>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Profile Info */}
              <div className="lg:col-span-2">
                <form onSubmit={handleProfileSubmit}>
                  <div className="space-y-6">
                    {/* Personal Information */}
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Personal Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Full Name
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <User className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                              {...registerProfile('name', {
                                required: 'Name is required',
                                minLength: {
                                  value: 2,
                                  message: 'Name must be at least 2 characters'
                                }
                              })}
                              type="text"
                              disabled={!isEditing}
                              className={`w-full pl-10 pr-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                                isEditing
                                  ? 'border-gray-300 focus:border-primary-500'
                                  : 'border-gray-200 bg-gray-50'
                              }`}
                            />
                          </div>
                          {profileErrors.name && (
                            <p className="mt-1 text-sm text-red-600">{profileErrors.name.message}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <Mail className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                              type="email"
                              value={user?.email || ''}
                              disabled
                              className="w-full pl-10 pr-3 py-2 border border-gray-200 bg-gray-50 rounded-md text-gray-500"
                            />
                          </div>
                          <p className="mt-1 text-sm text-gray-500">
                            Email cannot be changed
                          </p>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Phone
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <Phone className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                              {...registerProfile('phone')}
                              type="tel"
                              disabled={!isEditing}
                              className={`w-full pl-10 pr-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                                isEditing
                                  ? 'border-gray-300 focus:border-primary-500'
                                  : 'border-gray-200 bg-gray-50'
                              }`}
                              placeholder="+1 (555) 123-4567"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Address Information */}
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Address Information</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Street Address
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <MapPin className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                              {...registerProfile('address.street')}
                              type="text"
                              disabled={!isEditing}
                              className={`w-full pl-10 pr-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                                isEditing
                                  ? 'border-gray-300 focus:border-primary-500'
                                  : 'border-gray-200 bg-gray-50'
                              }`}
                              placeholder="123 Main Street"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              City
                            </label>
                            <input
                              {...registerProfile('address.city')}
                              type="text"
                              disabled={!isEditing}
                              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                                isEditing
                                  ? 'border-gray-300 focus:border-primary-500'
                                  : 'border-gray-200 bg-gray-50'
                              }`}
                              placeholder="New York"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              State
                            </label>
                            <input
                              {...registerProfile('address.state')}
                              type="text"
                              disabled={!isEditing}
                              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                                isEditing
                                  ? 'border-gray-300 focus:border-primary-500'
                                  : 'border-gray-200 bg-gray-50'
                              }`}
                              placeholder="NY"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              ZIP Code
                            </label>
                            <input
                              {...registerProfile('address.zipCode')}
                              type="text"
                              disabled={!isEditing}
                              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                                isEditing
                                  ? 'border-gray-300 focus:border-primary-500'
                                  : 'border-gray-200 bg-gray-50'
                              }`}
                              placeholder="10001"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Country
                          </label>
                          <select
                            {...registerProfile('address.country')}
                            disabled={!isEditing}
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                              isEditing
                                ? 'border-gray-300 focus:border-primary-500'
                                : 'border-gray-200 bg-gray-50'
                            }`}
                          >
                            <option value="">Select Country</option>
                            <option value="US">United States</option>
                            <option value="CA">Canada</option>
                            <option value="GB">United Kingdom</option>
                            <option value="DE">Germany</option>
                            <option value="FR">France</option>
                            <option value="IT">Italy</option>
                            <option value="ES">Spain</option>
                            <option value="XK">Kosovo</option>
                            <option value="AL">Albania</option>
                            <option value="RS">Serbia</option>
                            <option value="MK">North Macedonia</option>
                            <option value="ME">Montenegro</option>
                            <option value="BA">Bosnia and Herzegovina</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    {isEditing && (
                      <div className="flex space-x-4">
                        <button
                          type="submit"
                          className="btn btn-primary flex items-center"
                        >
                          <Save className="h-4 w-4 mr-1" />
                          Save Changes
                        </button>
                        <button
                          type="button"
                          onClick={handleCancel}
                          className="btn btn-outline flex items-center"
                        >
                          <X className="h-4 w-4 mr-1" />
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                </form>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Profile Picture */}
                <div className="text-center">
                  <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="h-12 w-12 text-primary-600" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900">{user?.name}</h3>
                  <p className="text-sm text-gray-500">{user?.email}</p>
                </div>

                {/* Change Password */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Security</h4>
                  {!isChangingPassword ? (
                    <button
                      onClick={() => setIsChangingPassword(true)}
                      className="w-full btn btn-outline btn-sm"
                    >
                      Change Password
                    </button>
                  ) : (
                    <form onSubmit={handlePasswordSubmit} className="space-y-3">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Current Password
                        </label>
                        <input
                          {...registerPassword('currentPassword', {
                            required: 'Current password is required'
                          })}
                          type="password"
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                        {passwordErrors.currentPassword && (
                          <p className="text-xs text-red-600 mt-1">
                            {passwordErrors.currentPassword.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          New Password
                        </label>
                        <input
                          {...registerPassword('newPassword', {
                            required: 'New password is required',
                            minLength: {
                              value: 6,
                              message: 'Password must be at least 6 characters'
                            }
                          })}
                          type="password"
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                        {passwordErrors.newPassword && (
                          <p className="text-xs text-red-600 mt-1">
                            {passwordErrors.newPassword.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Confirm New Password
                        </label>
                        <input
                          {...registerPassword('confirmPassword', {
                            required: 'Please confirm your password',
                            validate: value => value === watch('newPassword') || 'Passwords do not match'
                          })}
                          type="password"
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                        {passwordErrors.confirmPassword && (
                          <p className="text-xs text-red-600 mt-1">
                            {passwordErrors.confirmPassword.message}
                          </p>
                        )}
                      </div>

                      <div className="flex space-x-2">
                        <button
                          type="submit"
                          className="flex-1 btn btn-primary btn-sm"
                        >
                          Update
                        </button>
                        <button
                          type="button"
                          onClick={handlePasswordCancel}
                          className="flex-1 btn btn-outline btn-sm"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}
                </div>

                {/* Account Info */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Account Information</h4>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex justify-between">
                      <span>Member since:</span>
                      <span>{new Date(user?.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Role:</span>
                      <span className="capitalize">{user?.role}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Status:</span>
                      <span className="text-green-600">Active</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
