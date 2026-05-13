import type { Language, SiteConfig } from './types';

const configZhCN = {
    title: "Wenting Ma 的博客",
    description: "Wenting Ma 的笔记和文字。",
    keywords: "blog",
    author: "Wenting Ma",
    copy: {
        enable: true,
        copyright: {
            enable: false,
            limit_count: 50
        }
    },
    language: "zh-CN" as const,
    source_dir: "source",
    public_dir: "public",
    tag_dir: "tags",
    archive_dir: "archives",
    category_dir: "categories",
    subtitle: {
        enable: true,
        effect: true,
        typed_option: null,
        source: false,
        sub: [
            "初看前路近可至，细思百事竞待忙",
            "认知，信条，教导"
        ]
    },
    menu: {
        "归档": "/zh-CN/archives/ || fas fa-archive",
        "分类": "/zh-CN/categories/ || fas fa-folder-open",
        "友链&私人收藏": "/zh-CN/link/ || fas fa-link",
        "留言板": "/zh-CN/board/ || fas fa-user",
        "语言||fas fa-language": {
            "中文": "/zh-CN/ || fas fa-c",
            "English": "/en/ || fas fa-e"
        },
    },
    aside: {
        card_announcement: {
            content: "欢迎来到我的博客"
        }
    },
    date_format: "YYYY-MM-DD",
    per_page: 10
} satisfies SiteConfig;

const configEn = {
    title: "Wenting Ma",
    description: "Notes and writing by Wenting Ma.",
    keywords: "blog",
    author: "Wenting Ma",
    copy: {
        enable: true,
        copyright: {
            enable: false,
            limit_count: 50
        }
    },
    language: "en" as const,
    source_dir: "source",
    public_dir: "public",
    tag_dir: "tags",
    archive_dir: "archives",
    category_dir: "categories",
    subtitle: {
        enable: true,
        effect: true,
        typed_option: null,
        source: false,
        sub: [
            "Will there is a will, there is a way",
            "Courage and Honor !"
        ]
    },
    menu: {
        "Archives": "/en/archives/ || fas fa-archive",
        "Categories": "/en/categories/ || fas fa-folder-open",
        "Friends & Personal Collection": "/en/link/ || fas fa-link",
        "Board": "/en/board/ || fas fa-user",
        "Language||fas fa-language": {
            "中文": "/zh-CN/ || fas fa-c",
            "English": "/en/ || fas fa-e"
        },
    },
    aside: {
        card_announcement: {
            content: "Welcome to my blog"
        }
    },
    date_format: "YYYY-MM-DD",
    per_page: 10
} satisfies SiteConfig;

export const getConfig = (language: Language): SiteConfig => {
    switch (language) {
        case 'zh-CN':
            return configZhCN;
        case 'en':
            return configEn;
        default:
            return configZhCN;
    }
};
