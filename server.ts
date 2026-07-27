import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  app.post('/api/analyze', async (req, res) => {
    try {
      const { 
        url, repoUrl, productName, description, intendedCustomer, 
        devStage, pricing, businessModel, competitors, userGoals 
      } = req.body;
      
      if (!url && !repoUrl) {
        return res.status(400).json({ error: 'Must provide either a url or repoUrl' });
      }

      const prompt = `You are an expert technical due-diligence consultant, full-stack architect, and product strategist.
Perform a brutally honest, evidence-based review of the product described below.
URL: ${url || 'N/A'}
Repo: ${repoUrl || 'N/A'}
Product Name: ${productName || 'N/A'}
Description: ${description || 'N/A'}
Intended Customer: ${intendedCustomer || 'N/A'}
Dev Stage: ${devStage || 'N/A'}
Pricing: ${pricing || 'N/A'}
Business Model: ${businessModel || 'N/A'}
Competitors: ${competitors || 'N/A'}
User Goals: ${userGoals || 'N/A'}

Use Google Search to find information about the URL, the GitHub repo, and competitors. Analyze the available evidence.
Return a highly detailed JSON report exactly matching the requested schema. Ensure all scores are integers between 0 and 100.`;

      const recommendationSchema = {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            item: { type: Type.STRING },
            reason: { type: Type.STRING },
            userImpact: { type: Type.STRING },
            businessImpact: { type: Type.STRING },
            effort: { type: Type.STRING, enum: ['Small', 'Medium', 'Large'] },
            priority: { type: Type.STRING, enum: ['Critical', 'High', 'Medium', 'Low'] },
            timing: { type: Type.STRING, enum: ['Before launch', 'After launch', 'After customer validation'] }
          },
          required: ['item', 'reason', 'userImpact', 'businessImpact', 'effort', 'priority', 'timing']
        }
      };

      const pricingPlanSchema = {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            price: { type: Type.STRING },
            includes: { type: Type.ARRAY, items: { type: Type.STRING } },
            recommendedFor: { type: Type.STRING }
          },
          required: ['name', 'price', 'includes', 'recommendedFor']
        }
      };

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        tools: [{ googleSearch: {} }],
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              executiveVerdict: { type: Type.STRING },
              whatItActuallyIs: { type: Type.STRING },
              corePrincipleReview: { type: Type.STRING },
              productLogicReview: { type: Type.STRING },
              architectureReview: { type: Type.STRING },
              codeQualityReview: { type: Type.STRING },
              securityReliabilityReview: { type: Type.STRING },
              visualUxReview: { type: Type.STRING },
              marketReadiness: { type: Type.STRING },
              scores: {
                type: Type.OBJECT,
                properties: {
                  problemValue: { type: Type.NUMBER },
                  productClarity: { type: Type.NUMBER },
                  differentiation: { type: Type.NUMBER },
                  workflowQuality: { type: Type.NUMBER },
                  architecture: { type: Type.NUMBER },
                  codeQuality: { type: Type.NUMBER },
                  security: { type: Type.NUMBER },
                  reliability: { type: Type.NUMBER },
                  uiQuality: { type: Type.NUMBER },
                  uxQuality: { type: Type.NUMBER },
                  accessibility: { type: Type.NUMBER },
                  maintainability: { type: Type.NUMBER },
                  marketReadiness: { type: Type.NUMBER },
                  commercialPotential: { type: Type.NUMBER },
                  overall: { type: Type.NUMBER },
                  technical: { type: Type.NUMBER },
                  design: { type: Type.NUMBER },
                  business: { type: Type.NUMBER },
                  evidenceCoverage: { type: Type.NUMBER },
                },
                required: ['problemValue', 'productClarity', 'differentiation', 'workflowQuality', 'architecture', 'codeQuality', 'security', 'reliability', 'uiQuality', 'uxQuality', 'accessibility', 'maintainability', 'marketReadiness', 'commercialPotential', 'overall', 'technical', 'design', 'business', 'evidenceCoverage']
              },
              recommendations: {
                type: Type.OBJECT,
                properties: {
                  keep: recommendationSchema,
                  improve: recommendationSchema,
                  add: recommendationSchema,
                  remove: recommendationSchema
                },
                required: ['keep', 'improve', 'add', 'remove']
              },
              comparables: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    url: { type: Type.STRING },
                    targetCustomer: { type: Type.STRING },
                    pricing: { type: Type.STRING },
                    similarities: { type: Type.STRING },
                    differences: { type: Type.STRING }
                  },
                  required: ['name', 'url', 'targetCustomer', 'pricing', 'similarities', 'differences']
                }
              },
              pricing: {
                type: Type.OBJECT,
                properties: {
                  saas: pricingPlanSchema,
                  license: pricingPlanSchema,
                  whiteLabel: pricingPlanSchema,
                  acquisition: {
                    type: Type.OBJECT,
                    properties: {
                      suggestedAskingRange: { type: Type.STRING },
                      likelyClosingRange: { type: Type.STRING },
                      walkAwayFloor: { type: Type.STRING },
                      confidenceLevel: { type: Type.STRING },
                      assumptions: { type: Type.STRING }
                    },
                    required: ['suggestedAskingRange', 'likelyClosingRange', 'walkAwayFloor', 'confidenceLevel', 'assumptions']
                  }
                },
                required: ['saas', 'license', 'whiteLabel', 'acquisition']
              },
              topActions: { type: Type.ARRAY, items: { type: Type.STRING } },
              plan30Day: { type: Type.STRING },
              plan90Day: { type: Type.STRING },
              evidenceAndSources: { type: Type.STRING },
              unknownsAndConfidence: { type: Type.STRING },
              politeSummary: { type: Type.STRING },
              unfilteredSummary: { type: Type.STRING }
            },
            required: [
              'executiveVerdict', 'whatItActuallyIs', 'corePrincipleReview', 'productLogicReview',
              'architectureReview', 'codeQualityReview', 'securityReliabilityReview', 'visualUxReview',
              'marketReadiness', 'scores', 'recommendations', 'comparables', 'pricing',
              'topActions', 'plan30Day', 'plan90Day', 'evidenceAndSources', 'unknownsAndConfidence',
              'politeSummary', 'unfilteredSummary'
            ]
          }
        }
      });
      
      const reviewText = response.text;
      if (!reviewText) {
        return res.status(500).json({ error: 'Failed to generate review' });
      }

      const review = JSON.parse(reviewText);
      res.json(review);
    } catch (err: any) {
      console.error(err);
      res.status(500).json({ error: err.message || 'Internal Server Error' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
