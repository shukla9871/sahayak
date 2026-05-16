import re
import json

with open('problems-data.js', 'r', encoding='utf-8') as f:
    content = f.read()

# We need to add description and description_hi to each problem
# Let's extract the array using regex
import ast

def add_descriptions():
    with open('problems-data.js', 'r', encoding='utf-8') as f:
        lines = f.readlines()
        
    out = []
    for line in lines:
        if "name:'" in line and "time_estimate:" in line:
            # We are in a problem line
            # Let's extract name
            name_match = re.search(r"name:'([^']+)'", line)
            name_hi_match = re.search(r"name_hi:'([^']+)'", line)
            
            if name_match and name_hi_match:
                name = name_match.group(1)
                name_hi = name_hi_match.group(1)
                
                desc = f"Detailed guide and requirements for {name}."
                desc_hi = f"{name_hi} के लिए विस्तृत मार्गदर्शिका और आवश्यकताएं।"
                
                # Insert descriptions before time_estimate
                new_line = line.replace("time_estimate:", f"description:'{desc}', description_hi:'{desc_hi}', time_estimate:")
                out.append(new_line)
            else:
                out.append(line)
        else:
            out.append(line)
            
    with open('problems-data.js', 'w', encoding='utf-8') as f:
        f.writelines(out)

add_descriptions()
