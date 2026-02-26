#!/usr/bin/env python3
"""
Script to fetch all text style specifications from Figma.
Set FIGMA_ACCESS_TOKEN in your environment; get a token from Figma account settings.
"""
import json
import os
import requests
import time
import sys

FIGMA_TOKEN = os.environ.get("FIGMA_ACCESS_TOKEN", "")
FILE_KEY = "SFUjApCh3xmc1Nc9AnH41J"

def fetch_text_styles():
    if not FIGMA_TOKEN:
        print("Error: Set FIGMA_ACCESS_TOKEN in your environment (Figma account settings).", file=sys.stderr)
        sys.exit(1)
    # First get the list of text styles
    headers = {"X-Figma-Token": FIGMA_TOKEN}
    styles_url = f"https://api.figma.com/v1/files/{FILE_KEY}/styles"
    
    print("Fetching text styles list...")
    response = requests.get(styles_url, headers=headers)
    if response.status_code != 200:
        print(f"Error fetching styles: {response.status_code}")
        return
    
    data = response.json()
    text_styles = [s for s in data['meta']['styles'] if s.get('style_type') == 'TEXT']
    print(f"Found {len(text_styles)} text styles")
    
    # Fetch nodes in batches of 10
    all_specs = {}
    batch_size = 10
    
    for i in range(0, len(text_styles), batch_size):
        batch = text_styles[i:i+batch_size]
        node_ids = [s['node_id'] for s in batch]
        ids_param = ','.join(node_ids)
        
        print(f"Fetching batch {i//batch_size + 1} ({len(batch)} styles)...")
        nodes_url = f"https://api.figma.com/v1/files/{FILE_KEY}/nodes?ids={ids_param}"
        
        try:
            response = requests.get(nodes_url, headers=headers, timeout=30)
            if response.status_code == 200:
                nodes_data = response.json()
                for node_id, node_info in nodes_data.get('nodes', {}).items():
                    doc = node_info.get('document', {})
                    if doc.get('type') == 'TEXT':
                        style = doc.get('style', {})
                        style_name = None
                        for ts in text_styles:
                            if ts['node_id'] == node_id:
                                style_name = ts['name']
                                break
                        
                        if style_name:
                            all_specs[style_name] = {
                                'fontFamily': style.get('fontFamily', ''),
                                'fontSize': style.get('fontSize', ''),
                                'fontWeight': style.get('fontWeight', ''),
                                'fontStyle': style.get('fontStyle', ''),
                                'lineHeightPx': style.get('lineHeightPx', ''),
                                'lineHeightPercent': style.get('lineHeightPercent', ''),
                                'lineHeightPercentFontSize': style.get('lineHeightPercentFontSize', ''),
                                'lineHeightUnit': style.get('lineHeightUnit', ''),
                                'letterSpacing': style.get('letterSpacing', ''),
                                'textAlignHorizontal': style.get('textAlignHorizontal', ''),
                                'characters': doc.get('characters', '')[:50]
                            }
            else:
                print(f"  Error: {response.status_code}")
        except Exception as e:
            print(f"  Error fetching batch: {e}")
        
        time.sleep(0.5)  # Rate limiting
    
    return all_specs

if __name__ == '__main__':
    specs = fetch_text_styles()
    
    # Save to JSON
    with open('/Users/tony/UKG/text_styles_specs.json', 'w') as f:
        json.dump(specs, f, indent=2)
    
    # Print summary
    print(f"\n\nExtracted {len(specs)} text style specifications")
    print("\nCategories:")
    categories = {}
    for name in specs.keys():
        cat = name.split('/')[0] if '/' in name else 'Other'
        if cat not in categories:
            categories[cat] = []
        categories[cat].append(name)
    
    for cat in sorted(categories.keys()):
        print(f"  {cat}: {len(categories[cat])} styles")
