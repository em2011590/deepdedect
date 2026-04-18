/**
 * In-memory mock database for development/testing
 * This can be replaced with a real MongoDB connection
 */

interface MockUser {
  id: string
  name: string
  email: string
  password: string
  provider: 'credentials' | 'google'
  createdAt: Date
  updatedAt: Date
}

const mockUsers: Map<string, MockUser> = new Map()

export const mockDB = {
  users: {
    findOne: async (query: { email: string }) => {
      for (const user of mockUsers.values()) {
        if (user.email === query.email) {
          return user
        }
      }
      return null
    },
    create: async (data: Omit<MockUser, 'id' | 'createdAt' | 'updatedAt'>) => {
      const id = `user_${Date.now()}`
      const user: MockUser = {
        id,
        ...data,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      mockUsers.set(id, user)
      return user
    },
  },
}
