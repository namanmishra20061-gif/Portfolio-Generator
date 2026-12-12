import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Plus, Trash2, X } from 'lucide-react';
import { getCategoryIcon } from '../../utils';
import FlowingMenu from './FlowingMenu';

export default function SkillsPhilosophy({
  skills = [],
  isEditMode = false,
  setEditableSkills = () => {},
}) {
  const menuItems = skills.map((group) => ({
    link: '#',
    text: group.category,
    items: (group.items || []).map((item) => ({ name: item })),
  }));

  return (
    <section className="min-h-screen bg-white text-black font-sans flex flex-col justify-center">
      <div className="w-full px-6 md:px-12 lg:px-16 pt-24 pb-12 md:pt-12 md:pb-12 bg-white z-10 md:flex-shrink-0">
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-5 gap-y-8"
        >
          <div className="md:col-span-1">
            <h2 className="text-xs font-bold uppercase tracking-widest">
              Skills &amp; Philosophy
            </h2>
          </div>
          <div className="md:col-span-4">
            <blockquote className="text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-black uppercase leading-tight">
              “The function of good software is to make the complex appear to be simple.”
            </blockquote>
            <p className="mt-6">— Grady Booch</p>
          </div>
        </Motion.div>
      </div>

      {isEditMode ? (
        <div className="w-full border-t border-black px-6 md:px-16 py-8 bg-white space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {skills.map((group, idx) => (
              <div key={idx} className="border border-black p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    value={group.category}
                    onChange={(e) => {
                      const val = e.target.value;
                      setEditableSkills(
                        skills.map((g, i) =>
                          i === idx ? { ...g, category: val, icon: getCategoryIcon(val) } : g
                        )
                      );
                    }}
                    className="font-black uppercase text-sm border-b border-black/30 focus:border-black outline-none flex-1 py-1"
                  />
                  <button
                    type="button"
                    onClick={() => setEditableSkills(skills.filter((_, i) => i !== idx))}
                    className="text-red-600 hover:text-red-800 p-1"
                    title="Delete Category"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(group.items || []).map((item, sIdx) => (
                    <span
                      key={sIdx}
                      className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-mono border border-black/20"
                    >
                      {item}
                      <button
                        type="button"
                        onClick={() =>
                          setEditableSkills(
                            skills.map((g, i) =>
                              i === idx
                                ? { ...g, items: g.items.filter((_, j) => j !== sIdx) }
                                : g
                            )
                          )
                        }
                        className="text-red-600"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <input
                  type="text"
                  placeholder="Add skill + Enter"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && e.target.value.trim()) {
                      const val = e.target.value.trim();
                      setEditableSkills(
                        skills.map((g, i) =>
                          i === idx ? { ...g, items: [...(g.items || []), val] } : g
                        )
                      );
                      e.target.value = '';
                    }
                  }}
                  className="w-full text-xs px-2 py-1.5 border border-black/30 outline-none focus:border-black"
                />
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() =>
              setEditableSkills([
                ...skills,
                { category: 'New Category', icon: 'Zap', items: ['React'] },
              ])
            }
            className="px-5 py-2.5 border border-black text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition inline-flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Add Category
          </button>
        </div>
      ) : (
        <div className="w-full border-t border-black relative overflow-hidden">
          <FlowingMenu items={menuItems} speed={3} marqueeBgColor="#000000" />
        </div>
      )}
    </section>
  );
}
