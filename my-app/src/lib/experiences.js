import { supabase } from './supabase'

// Get all experiences
export async function getExperiences() {
  try {
    const { data, error } = await supabase
      .from('experiences')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return { data, error: null }
  } catch (error) {
    console.error('Error fetching experiences:', error)
    return { data: null, error }
  }
}

// Create a new experience
export async function createExperience(experience) {
  try {
    const { data, error } = await supabase
      .from('experiences')
      .insert([experience])
      .select()
      .single()

    if (error) throw error
    return { data, error: null }
  } catch (error) {
    console.error('Error creating experience:', error)
    return { data: null, error }
  }
}

// Update an experience
export async function updateExperience(id, updates) {
  try {
    const { data, error } = await supabase
      .from('experiences')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return { data, error: null }
  } catch (error) {
    console.error('Error updating experience:', error)
    return { data: null, error }
  }
}

// Delete an experience
export async function deleteExperience(id) {
  try {
    const { error } = await supabase
      .from('experiences')
      .delete()
      .eq('id', id)

    if (error) throw error
    return { error: null }
  } catch (error) {
    console.error('Error deleting experience:', error)
    return { error }
  }
}

// Toggle experience status (planned <-> completed)
export async function toggleExperienceStatus(id, currentStatus) {
  try {
    const newStatus = currentStatus === 'completed' ? 'planned' : 'completed'
    const updates = {
      status: newStatus,
      completed_at: newStatus === 'completed' ? new Date().toISOString() : null
    }

    const { data, error } = await supabase
      .from('experiences')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return { data, error: null }
  } catch (error) {
    console.error('Error toggling experience status:', error)
    return { data: null, error }
  }
}
