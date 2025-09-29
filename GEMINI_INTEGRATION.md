# Zazen AI - Gemini 2.0 Integration

## Overview
Zazen AI now uses Google's Gemini 2.0 Flash model to provide enhanced startup idea analysis with three key features:

### 🔍 Enhanced Concept
AI-powered enhancement of user startup ideas with detailed analysis of:
- Core value propositions
- Target market identification
- Potential improvements
- Competitive advantages

### 🏢 Similar Startups
Intelligent matching with existing companies including:
- Company names and descriptions
- Similarity percentages (60-85%)
- Market positioning analysis

### 🎯 Differentiation Opportunities
Strategic recommendations for standing out:
- Niche market focus
- Technology implementation
- User experience improvements
- Partnership opportunities

## API Setup

### Environment Variables
Add your Gemini API key to `.env.local`:
```
GEMINI_API_KEY=your_api_key_here
```

### Get API Key
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Add it to your environment variables

## Features

### Pages
- `/` - Landing page with idea input and analysis
- `/enhance` - Dedicated enhancement page with better UX

### API Endpoints
- `POST /api/enhance-idea` - Gemini 2.0 powered idea enhancement

### Components
- Enhanced idea display
- Similar startups with match percentages
- Differentiation opportunities list
- Error handling and fallback responses

## Usage

1. Enter your startup idea in the textarea
2. Click "Enhance Idea with AI"
3. Get comprehensive analysis powered by Gemini 2.0
4. Review similar startups and differentiation opportunities

## Model Configuration

Uses `gemini-2.0-flash-exp` with:
- Temperature: 0.7 (balanced creativity)
- Max tokens: 2048 (comprehensive responses)
- Structured prompts for consistent output

## Error Handling

- Graceful fallbacks if API fails
- Structured error responses
- Loading states and user feedback
