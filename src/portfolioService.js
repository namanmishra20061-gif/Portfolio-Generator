// Portfolio Service - Handles API calls to Supabase
// This service manages saving and retrieving portfolio data

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Initialize Supabase client dynamically to avoid import issues
let supabaseClient = null;

async function getSupabaseClient() {
  if (supabaseClient) return supabaseClient;
  
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    throw new Error('Supabase credentials not configured. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env.local file.');
  }

  const { createClient } = await import('@supabase/supabase-js');
  supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  return supabaseClient;
}

// Generate a unique slug from the user's name
export function generateSlug(name) {
  // Convert to lowercase, replace spaces and special chars with hyphens
  const baseSlug = name
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]/g, '');
  
  // Add a short random suffix to ensure uniqueness
  const randomSuffix = Math.random().toString(36).substring(2, 8);
  return `${baseSlug}-${randomSuffix}`;
}

// Save a new portfolio to the database
export async function savePortfolio(portfolioData) {
  try {
    const client = await getSupabaseClient();
    const slug = generateSlug(portfolioData.personalInfo.name);
    
    // Inject the PIN, Avatar & Theme metadata into the skills JSON array
    const skillsWithMeta = [
      ...(portfolioData.skills || []),
      { category: "SYSTEM_PIN_METADATA", items: [portfolioData.pin || ""], icon: "Lock" },
      { category: "SYSTEM_THEME_METADATA", items: [portfolioData.theme || "default"], icon: "Sparkles" }
    ];
    if (portfolioData.personalInfo?.avatar) {
      skillsWithMeta.push({
        category: "SYSTEM_AVATAR_METADATA",
        items: [portfolioData.personalInfo.avatar],
        icon: "User"
      });
    }
    if (Array.isArray(portfolioData.experience) && portfolioData.experience.length > 0) {
      skillsWithMeta.push({
        category: "SYSTEM_EXPERIENCE_METADATA",
        items: [JSON.stringify(portfolioData.experience)],
        icon: "Briefcase"
      });
    }
    
    const { data, error } = await client
      .from('portfolios')
      .insert([
        {
          slug,
          full_name: portfolioData.personalInfo.name,
          email_address: portfolioData.personalInfo.email,
          job_title: portfolioData.personalInfo.role,
          hero_phrase: portfolioData.personalInfo.heroSubtitle,
          tagline: portfolioData.personalInfo.tagline,
          about_me: portfolioData.personalInfo.about + (portfolioData.personalInfo.aboutSecondary ? '\n\n' + portfolioData.personalInfo.aboutSecondary : ''),
          github_url: portfolioData.personalInfo.github,
          linkedin_url: portfolioData.personalInfo.linkedin,
          theme: portfolioData.theme || 'default',
          skills: skillsWithMeta,
          projects: portfolioData.projects
        }
      ])
      .select('slug')
      .single();

    if (error) {
      console.error('Error saving portfolio:', error);
      throw new Error(`Failed to save portfolio: ${error.message}`);
    }

    return { slug: data.slug, success: true };
  } catch (error) {
    console.error('Save portfolio error:', error);
    throw error;
  }
}

// Update an existing portfolio in the database
export async function updatePortfolio(slug, portfolioData, pin) {
  try {
    const client = await getSupabaseClient();
    
    // Inject the PIN, Avatar & Theme metadata into the updated skills JSON array
    const skillsWithMeta = [
      ...(portfolioData.skills || []),
      { category: "SYSTEM_PIN_METADATA", items: [pin || ""], icon: "Lock" },
      { category: "SYSTEM_THEME_METADATA", items: [portfolioData.theme || "default"], icon: "Sparkles" }
    ];
    if (portfolioData.personalInfo?.avatar) {
      skillsWithMeta.push({
        category: "SYSTEM_AVATAR_METADATA",
        items: [portfolioData.personalInfo.avatar],
        icon: "User"
      });
    }
    if (Array.isArray(portfolioData.experience) && portfolioData.experience.length > 0) {
      skillsWithMeta.push({
        category: "SYSTEM_EXPERIENCE_METADATA",
        items: [JSON.stringify(portfolioData.experience)],
        icon: "Briefcase"
      });
    }

    const updatePayload = {
      full_name: portfolioData.personalInfo.name,
      email_address: portfolioData.personalInfo.email,
      job_title: portfolioData.personalInfo.role,
      hero_phrase: portfolioData.personalInfo.heroSubtitle,
      tagline: portfolioData.personalInfo.tagline,
      about_me: portfolioData.personalInfo.about,
      github_url: portfolioData.personalInfo.github,
      linkedin_url: portfolioData.personalInfo.linkedin,
      theme: portfolioData.theme || 'default',
      skills: skillsWithMeta,
      projects: portfolioData.projects
    };

    const { data, error } = await client
      .from('portfolios')
      .update(updatePayload)
      .eq('slug', slug)
      .select('slug')
      .single();

    if (error) {
      console.error('Error updating portfolio:', error);
      throw new Error(`Failed to update portfolio: ${error.message}`);
    }

    return { slug: data.slug, success: true };
  } catch (error) {
    console.error('Update portfolio error:', error);
    throw error;
  }
}

// Fetch a portfolio by slug
export async function getPortfolioBySlug(slug) {
  try {
    const client = await getSupabaseClient();
    
    const { data, error } = await client
      .from('portfolios')
      .select('*')
      .eq('slug', slug)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        // No rows found - this is a 404
        return { data: null, notFound: true };
      }
      console.error('Error fetching portfolio:', error);
      throw new Error(`Failed to fetch portfolio: ${error.message}`);
    }

    // Extract PIN, Avatar & Theme and filter them out of user-facing skills
    const dbSkills = data.skills || [];
    const pinObj = dbSkills.find(s => s.category === "SYSTEM_PIN_METADATA");
    const pin = pinObj && pinObj.items && pinObj.items[0] ? pinObj.items[0] : "";

    const avatarObj = dbSkills.find(s => s.category === "SYSTEM_AVATAR_METADATA");
    const avatar = avatarObj && avatarObj.items && avatarObj.items[0] 
      ? avatarObj.items[0] 
      : (data.avatar_url || data.profile_image || "");

    const themeObj = dbSkills.find(s => s.category === "SYSTEM_THEME_METADATA");
    const theme = themeObj && themeObj.items && themeObj.items[0] 
      ? themeObj.items[0] 
      : (data.theme || "default");

    const expObj = dbSkills.find(s => s.category === "SYSTEM_EXPERIENCE_METADATA");
    let experience = [];
    if (expObj && expObj.items && expObj.items[0]) {
      try {
        const parsed = JSON.parse(expObj.items[0]);
        if (Array.isArray(parsed)) experience = parsed;
      } catch {
        experience = [];
      }
    }

    const cleanSkills = dbSkills.filter(s => 
      s.category !== "SYSTEM_PIN_METADATA" && 
      s.category !== "SYSTEM_AVATAR_METADATA" &&
      s.category !== "SYSTEM_THEME_METADATA" &&
      s.category !== "SYSTEM_EXPERIENCE_METADATA"
    );

    // Transform database column names to match frontend expectations
    return {
      data: {
        personalInfo: {
          name: data.full_name,
          email: data.email_address,
          role: data.job_title,
          heroSubtitle: data.hero_phrase,
          tagline: data.tagline,
          about: data.about_me,
          aboutSecondary: '', // already merged into about_me
          github: data.github_url,
          linkedin: data.linkedin_url,
          avatar: avatar
        },
        skills: cleanSkills,
        projects: data.projects,
        experience: experience,
        pin: pin,
        theme: theme
      },
      notFound: false
    };
  } catch (error) {
    console.error('Get portfolio error:', error);
    throw error;
  }
}


// Check if a slug exists
export async function checkSlugExists(slug) {
  try {
    const client = await getSupabaseClient();
    
    const { data, error } = await client
      .from('portfolios')
      .select('id')
      .eq('slug', slug)
      .limit(1);

    if (error) throw error;
    return data && data.length > 0;
  } catch (error) {
    console.error('Check slug error:', error);
    return false;
  }
}
